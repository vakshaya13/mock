/**
 * Casevia Local Persistence & Database Layer
 * Synchronizes user progress, quiz results, journal notes, bookmarks,
 * profile preferences, notification settings, privacy controls, and feedback
 * across LocalStorage and IndexedDB for offline-first mobile & web reliability.
 */

export interface QuizAttempt {
  id: string;
  date: string;
  score: number;
  total: number;
  accuracy: number;
  xpEarned: number;
}

export interface UserProfilePrefs {
  displayName: string;
  bio: string;
  city: string;
  preferredLanguage: 'English' | 'Hindi (Simple Terms)' | 'Bilingual';
  dailyGoalMinutes: number;
}

export interface NotificationSettings {
  dailyChallengeReminder: boolean;
  newLawsAlerts: boolean;
  cyberSafetyAlerts: boolean;
  weeklyProgressDigest: boolean;
}

export interface PrivacyControls {
  saveLearningHistory: boolean;
  personalizedRecommendations: boolean;
  analyticsOptIn: boolean;
}

export interface UserFeedback {
  id: string;
  rating: number;
  topic: string;
  message: string;
  submittedAt: string;
}

export interface CaseviaDatabaseSnapshot {
  solvedScenarioIds: string[];
  savedLawIds: string[];
  quizAttempts: QuizAttempt[];
  cyberChecklist: number[];
  journalCount: number;
  totalXp: number;
  streakDays: number;
  profile: UserProfilePrefs;
  notifications: NotificationSettings;
  privacy: PrivacyControls;
  feedbacks: UserFeedback[];
}

const KEYS = {
  SOLVED_SCENARIOS: 'casevia-solved-scenarios',
  SAVED_LAWS: 'casevia-saved-indian-laws',
  QUIZ_ATTEMPTS: 'casevia-quiz-attempts',
  CYBER_CHECKLIST: 'casevia-cyber-checklist',
  JOURNAL: 'casevia-learning-journal',
  PROFILE: 'casevia-profile-prefs',
  NOTIFICATIONS: 'casevia-notification-settings',
  PRIVACY: 'casevia-privacy-controls',
  FEEDBACK: 'casevia-user-feedback',
  XP_BONUS: 'casevia-bonus-xp',
};

const DEFAULT_PROFILE: UserProfilePrefs = {
  displayName: 'Casevia Learner',
  bio: 'Exploring everyday Indian laws, rights, and smart legal decisions.',
  city: 'Bengaluru, India',
  preferredLanguage: 'English',
  dailyGoalMinutes: 20,
};

const DEFAULT_NOTIFICATIONS: NotificationSettings = {
  dailyChallengeReminder: true,
  newLawsAlerts: true,
  cyberSafetyAlerts: true,
  weeklyProgressDigest: false,
};

const DEFAULT_PRIVACY: PrivacyControls = {
  saveLearningHistory: true,
  personalizedRecommendations: true,
  analyticsOptIn: false,
};

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage quota errors
  }
  mirrorToIndexedDb(key, value);
}

/** Mirror records asynchronously into IndexedDB for structured mobile offline storage */
function mirrorToIndexedDb(key: string, value: unknown): void {
  if (typeof indexedDB === 'undefined') return;
  try {
    const req = indexedDB.open('casevia-db', 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains('kv')) {
        db.createObjectStore('kv');
      }
    };
    req.onsuccess = () => {
      const db = req.result;
      const tx = db.transaction('kv', 'readwrite');
      tx.objectStore('kv').put(value, key);
    };
  } catch {
    // ignore IndexedDB errors in restricted environments
  }
}

export function getQuizAttempts(): QuizAttempt[] {
  return readJson<QuizAttempt[]>(KEYS.QUIZ_ATTEMPTS, []);
}

export function recordQuizAttempt(attempt: Omit<QuizAttempt, 'id' | 'date'>): QuizAttempt {
  const full: QuizAttempt = {
    ...attempt,
    id: `qz-${Date.now()}`,
    date: new Date().toISOString().slice(0, 10),
  };
  const next = [full, ...getQuizAttempts()].slice(0, 25);
  writeJson(KEYS.QUIZ_ATTEMPTS, next);
  return full;
}

export function getProfilePrefs(fallbackName?: string): UserProfilePrefs {
  const saved = readJson<Partial<UserProfilePrefs>>(KEYS.PROFILE, {});
  return {
    ...DEFAULT_PROFILE,
    ...(fallbackName ? { displayName: fallbackName } : {}),
    ...saved,
  };
}

export function saveProfilePrefs(prefs: UserProfilePrefs): void {
  writeJson(KEYS.PROFILE, prefs);
}

export function getNotificationSettings(): NotificationSettings {
  return {
    ...DEFAULT_NOTIFICATIONS,
    ...readJson<Partial<NotificationSettings>>(KEYS.NOTIFICATIONS, {}),
  };
}

export function saveNotificationSettings(settings: NotificationSettings): void {
  writeJson(KEYS.NOTIFICATIONS, settings);
}

export function getPrivacyControls(): PrivacyControls {
  return {
    ...DEFAULT_PRIVACY,
    ...readJson<Partial<PrivacyControls>>(KEYS.PRIVACY, {}),
  };
}

export function savePrivacyControls(controls: PrivacyControls): void {
  writeJson(KEYS.PRIVACY, controls);
}

export function getFeedbackList(): UserFeedback[] {
  return readJson<UserFeedback[]>(KEYS.FEEDBACK, []);
}

export function submitFeedback(entry: Omit<UserFeedback, 'id' | 'submittedAt'>): UserFeedback {
  const record: UserFeedback = {
    ...entry,
    id: `fb-${Date.now()}`,
    submittedAt: new Date().toISOString().slice(0, 10),
  };
  const next = [record, ...getFeedbackList()];
  writeJson(KEYS.FEEDBACK, next);
  return record;
}

export function getDatabaseSnapshot(fallbackName?: string): CaseviaDatabaseSnapshot {
  const solvedScenarioIds = readJson<string[]>(KEYS.SOLVED_SCENARIOS, []);
  const savedLawIds = readJson<string[]>(KEYS.SAVED_LAWS, []);
  const quizAttempts = getQuizAttempts();
  const cyberChecklist = readJson<number[]>(KEYS.CYBER_CHECKLIST, []);
  const journal = readJson<unknown[]>(KEYS.JOURNAL, []);
  const bonusXp = readJson<number>(KEYS.XP_BONUS, 0);

  const quizXp = quizAttempts.reduce((s, a) => s + a.xpEarned, 0);
  const scenarioXp = solvedScenarioIds.length * 110;
  const cyberXp = cyberChecklist.length * 25;
  const totalXp = 250 + quizXp + scenarioXp + cyberXp + bonusXp;

  return {
    solvedScenarioIds,
    savedLawIds,
    quizAttempts,
    cyberChecklist,
    journalCount: journal.length,
    totalXp,
    streakDays: Math.max(1, solvedScenarioIds.length + quizAttempts.length + 1),
    profile: getProfilePrefs(fallbackName),
    notifications: getNotificationSettings(),
    privacy: getPrivacyControls(),
    feedbacks: getFeedbackList(),
  };
}

export function clearAllLearningHistory(): void {
  Object.values(KEYS).forEach((k) => {
    try {
      localStorage.removeItem(k);
    } catch {
      // ignore
    }
  });
}
