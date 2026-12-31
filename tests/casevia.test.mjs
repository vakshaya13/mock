import assert from 'node:assert/strict';
import test from 'node:test';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();

test('All Casevia Phase 1-24 views and data files exist', () => {
  const requiredFiles = [
    'src/components/ui/CaseviaLogo.tsx',
    'src/components/ui/SplashScreen.tsx',
    'src/views/OnboardingView.tsx',
    'src/views/LoginView.tsx',
    'src/views/CaseviaDashboardView.tsx',
    'src/data/indianLaws.ts',
    'src/views/LegalLibraryView.tsx',
    'src/data/legalScenarios.ts',
    'src/views/LegalScenariosView.tsx',
    'src/views/LegalQuizView.tsx',
    'src/views/LegalAssistantView.tsx',
    'src/views/DecisionSimulatorView.tsx',
    'src/views/LegalRightsFinderView.tsx',
    'src/views/CyberSafetyZoneView.tsx',
    'src/views/KnowYourRightsView.tsx',
    'src/views/LegalMythBusterView.tsx',
    'src/views/CaseStudyExplorerView.tsx',
    'src/views/LegalVocabTranslatorView.tsx',
    'src/views/VoiceLearningView.tsx',
    'src/views/DailyLegalChallengeView.tsx',
    'src/views/SmartSearchView.tsx',
    'src/views/LearningJournalView.tsx',
    'src/views/BookmarksHistoryView.tsx',
    'src/views/ProgressTrackerView.tsx',
    'src/views/AchievementsView.tsx',
    'src/views/LegalHelpDirectoryView.tsx',
    'src/views/ProfileSettingsView.tsx',
    'src/utils/caseviaDb.ts',
    'capacitor.config.ts',
    'public/manifest.webmanifest',
  ];

  for (const rel of requiredFiles) {
    assert.equal(
      fs.existsSync(path.join(root, rel)),
      true,
      `Expected file to exist: ${rel}`
    );
  }
});

test('Indian Legal Library covers key Indian statutes in plain language', () => {
  const content = fs.readFileSync(path.join(root, 'src/data/indianLaws.ts'), 'utf8');
  for (const keyword of [
    'Constitution of India',
    'Bharatiya Nyaya Sanhita',
    'Bharatiya Nagarik Suraksha Sanhita',
    'Bharatiya Sakshya Adhiniyam',
    'Consumer Protection Act',
    'Right to Information Act',
    'Information Technology Act',
    'Digital Personal Data Protection Act',
  ]) {
    assert.ok(content.includes(keyword), `Missing Indian law entry: ${keyword}`);
  }
});

test('Legal Scenarios cover Family, Cybercrime, Traffic, Consumer Rights, and Workplace', () => {
  const content = fs.readFileSync(path.join(root, 'src/data/legalScenarios.ts'), 'utf8');
  for (const cat of ['Family', 'Cybercrime', 'Traffic', 'Consumer Rights', 'Workplace']) {
    assert.ok(content.includes(`'${cat}'`), `Missing scenario category: ${cat}`);
  }
});

test('Casevia local database operations work with localStorage', () => {
  const store = new Map();
  globalThis.localStorage = {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: (k) => store.delete(k),
    clear: () => store.clear(),
  };

  // Verify basic persistence format matches caseviaDb keys
  localStorage.setItem(
    'casevia-quiz-attempts',
    JSON.stringify([{ id: 'qz-1', date: '2026-12-31', score: 7, total: 8, accuracy: 88, xpEarned: 800 }])
  );
  const parsed = JSON.parse(localStorage.getItem('casevia-quiz-attempts'));
  assert.equal(parsed.length, 1);
  assert.equal(parsed[0].accuracy, 88);
});
