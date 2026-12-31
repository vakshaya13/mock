import React, { useState } from 'react';
import {
  Bell,
  CheckCircle2,
  Lock,
  MessageSquarePlus,
  Send,
  Shield,
  Trash2,
  User,
} from 'lucide-react';
import { AuthSession } from '../utils/auth';
import {
  clearAllLearningHistory,
  getFeedbackList,
  getNotificationSettings,
  getPrivacyControls,
  getProfilePrefs,
  saveNotificationSettings,
  savePrivacyControls,
  saveProfilePrefs,
  submitFeedback,
} from '../utils/caseviaDb';

interface ProfileSettingsViewProps {
  user: AuthSession;
  onShowToast: (msg: string) => void;
}

export const ProfileSettingsView: React.FC<ProfileSettingsViewProps> = ({
  user,
  onShowToast,
}) => {
  const [profile, setProfile] = useState(() => getProfilePrefs(user.name));
  const [notifs, setNotifs] = useState(getNotificationSettings);
  const [privacy, setPrivacy] = useState(getPrivacyControls);
  const [feedbackTopic, setFeedbackTopic] = useState('Feature Suggestion');
  const [feedbackRating, setFeedbackRating] = useState(5);
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [feedbacks, setFeedbacks] = useState(getFeedbackList);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    saveProfilePrefs(profile);
    onShowToast('Profile preferences saved.');
  };

  const toggleNotif = (key: keyof typeof notifs) => {
    const next = { ...notifs, [key]: !notifs[key] };
    setNotifs(next);
    saveNotificationSettings(next);
    onShowToast('Notification settings updated.');
  };

  const togglePrivacy = (key: keyof typeof privacy) => {
    const next = { ...privacy, [key]: !privacy[key] };
    setPrivacy(next);
    savePrivacyControls(next);
    onShowToast('Privacy preference updated.');
  };

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackMessage.trim()) return;
    const saved = submitFeedback({
      topic: feedbackTopic,
      rating: feedbackRating,
      message: feedbackMessage.trim(),
    });
    setFeedbacks((prev) => [saved, ...prev]);
    setFeedbackMessage('');
    onShowToast('Thank you! Your feedback has been saved.');
  };

  const handleClearHistory = () => {
    clearAllLearningHistory();
    onShowToast('Local learning history and preferences cleared.');
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-10">
      {/* Banner */}
      <section className="relative overflow-hidden rounded-3xl border border-[#d4a853]/25 bg-gradient-to-br from-[#0c1324] via-[#0f182e] to-[#070b14] p-6 text-white shadow-soft sm:p-8">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#d4a853]/40 bg-[#d4a853]/15 text-xl font-bold text-[#f5dda0]">
            {user.initials}
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f5dda0]">
              Account &amp; Preferences
            </p>
            <h1 className="font-display mt-1 text-2xl font-semibold text-white">
              {profile.displayName}
            </h1>
            <p className="text-xs text-slate-300">
              {user.email} · {user.role}
            </p>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Profile Form */}
        <form onSubmit={handleSaveProfile} className="safora-card space-y-4 p-6 lg:col-span-6">
          <div className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
            <User className="h-5 w-5 text-[#d4a853]" />
            Professional Profile
          </div>

          <div>
            <label className="safora-label">Display Name</label>
            <input
              type="text"
              value={profile.displayName}
              onChange={(e) => setProfile({ ...profile, displayName: e.target.value })}
              className="safora-input"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="safora-label">City / Jurisdiction</label>
              <input
                type="text"
                value={profile.city}
                onChange={(e) => setProfile({ ...profile, city: e.target.value })}
                className="safora-input"
              />
            </div>
            <div>
              <label className="safora-label">Preferred Language</label>
              <select
                value={profile.preferredLanguage}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    preferredLanguage: e.target.value as typeof profile.preferredLanguage,
                  })
                }
                className="safora-input"
              >
                <option value="English">English</option>
                <option value="Hindi (Simple Terms)">Hindi (Simple Terms)</option>
                <option value="Bilingual">Bilingual</option>
              </select>
            </div>
          </div>

          <div>
            <label className="safora-label">Short Bio</label>
            <textarea
              rows={2}
              value={profile.bio}
              onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
              className="safora-input resize-none"
            />
          </div>

          <div>
            <label className="safora-label">
              Daily Study Goal ({profile.dailyGoalMinutes} min/day)
            </label>
            <input
              type="range"
              min={5}
              max={60}
              step={5}
              value={profile.dailyGoalMinutes}
              onChange={(e) =>
                setProfile({ ...profile, dailyGoalMinutes: Number(e.target.value) })
              }
              className="w-full accent-[#d4a853]"
            />
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#c8963e] via-[#d4a853] to-[#e8c675] px-5 py-2.5 text-sm font-semibold text-[#070b14]"
          >
            <CheckCircle2 className="h-4 w-4" />
            Save Profile
          </button>
        </form>

        {/* Notifications & Privacy */}
        <div className="space-y-6 lg:col-span-6">
          <section className="safora-card p-6">
            <div className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
              <Bell className="h-5 w-5 text-[#d4a853]" />
              Notification Settings
            </div>
            <div className="mt-4 space-y-3">
              {[
                { key: 'dailyChallengeReminder' as const, label: 'Daily Legal Challenge reminders' },
                { key: 'newLawsAlerts' as const, label: 'Updates on important Indian laws' },
                { key: 'cyberSafetyAlerts' as const, label: 'Cyber fraud & scam awareness alerts' },
                { key: 'weeklyProgressDigest' as const, label: 'Weekly learning progress summary' },
              ].map((item) => (
                <label
                  key={item.key}
                  className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50/70 px-4 py-3 text-sm dark:border-slate-800 dark:bg-slate-950/40"
                >
                  <span className="text-slate-700 dark:text-slate-200">{item.label}</span>
                  <input
                    type="checkbox"
                    checked={notifs[item.key]}
                    onChange={() => toggleNotif(item.key)}
                    className="h-4 w-4 accent-[#d4a853]"
                  />
                </label>
              ))}
            </div>
          </section>

          <section className="safora-card p-6">
            <div className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
              <Lock className="h-5 w-5 text-emerald-500" />
              Privacy Controls
            </div>
            <div className="mt-4 space-y-3">
              {[
                { key: 'saveLearningHistory' as const, label: 'Save scenario & quiz history locally' },
                { key: 'personalizedRecommendations' as const, label: 'Personalized legal topic suggestions' },
                { key: 'analyticsOptIn' as const, label: 'Anonymous app improvement metrics' },
              ].map((item) => (
                <label
                  key={item.key}
                  className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50/70 px-4 py-3 text-sm dark:border-slate-800 dark:bg-slate-950/40"
                >
                  <span className="text-slate-700 dark:text-slate-200">{item.label}</span>
                  <input
                    type="checkbox"
                    checked={privacy[item.key]}
                    onChange={() => togglePrivacy(item.key)}
                    className="h-4 w-4 accent-[#d4a853]"
                  />
                </label>
              ))}
            </div>

            <button
              type="button"
              onClick={handleClearHistory}
              className="mt-4 inline-flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-semibold text-rose-700 transition hover:bg-rose-100 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Clear Local Learning Data
            </button>
          </section>
        </div>
      </div>

      {/* Feedback Section */}
      <section className="safora-card p-6">
        <div className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
          <MessageSquarePlus className="h-5 w-5 text-[#d4a853]" />
          Send Feedback
        </div>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Share suggestions, request new Indian law guides, or report an issue.
        </p>

        <form onSubmit={handleFeedbackSubmit} className="mt-4 space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="safora-label">Topic</label>
              <select
                value={feedbackTopic}
                onChange={(e) => setFeedbackTopic(e.target.value)}
                className="safora-input"
              >
                <option>Feature Suggestion</option>
                <option>New Law Request</option>
                <option>Scenario Improvement</option>
                <option>Bug Report</option>
              </select>
            </div>
            <div>
              <label className="safora-label">Rating ({feedbackRating}/5)</label>
              <div className="flex gap-2 pt-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setFeedbackRating(star)}
                    className={`rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                      feedbackRating >= star
                        ? 'border-[#d4a853] bg-[#d4a853]/15 text-[#9a7024] dark:text-[#f5dda0]'
                        : 'border-slate-200 text-slate-400 dark:border-slate-700'
                    }`}
                  >
                    {star} ★
                  </button>
                ))}
              </div>
            </div>
          </div>

          <textarea
            rows={3}
            required
            value={feedbackMessage}
            onChange={(e) => setFeedbackMessage(e.target.value)}
            placeholder="Write your feedback here…"
            className="safora-input resize-none"
          />

          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
              <Shield className="h-3.5 w-3.5 text-[#d4a853]" />
              Stored securely in your Casevia database
            </span>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#c8963e] via-[#d4a853] to-[#e8c675] px-5 py-2.5 text-sm font-semibold text-[#070b14]"
            >
              <Send className="h-4 w-4" />
              Submit Feedback
            </button>
          </div>
        </form>

        {feedbacks.length > 0 && (
          <div className="mt-5 space-y-2 border-t border-slate-100 pt-4 dark:border-slate-800">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Recent Submissions ({feedbacks.length})
            </p>
            {feedbacks.slice(0, 3).map((fb) => (
              <div
                key={fb.id}
                className="rounded-xl border border-slate-200/80 bg-slate-50 px-4 py-2.5 text-xs dark:border-slate-800 dark:bg-slate-950/50"
              >
                <span className="font-bold text-[#9a7024] dark:text-[#f5dda0]">
                  {fb.topic} ({fb.rating}★)
                </span>{' '}
                — <span className="text-slate-700 dark:text-slate-300">{fb.message}</span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
