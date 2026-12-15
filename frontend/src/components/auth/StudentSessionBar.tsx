import { useState } from 'react';
import type { AssessmentResult, MeasurementRecord, UserProfile } from '@virtuallab/shared';
import { apiClient } from '../../api/client';

export interface StudentSessionBarProps {
  measurements: readonly MeasurementRecord[];
  completedStepsCount: number;
  assessmentResult?: AssessmentResult;
}

export function StudentSessionBar({
  measurements,
  completedStepsCount,
  assessmentResult,
}: StudentSessionBarProps) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setStatusMessage(null);
    try {
      const result = await apiClient.login({ email, password });
      setUser(result.user);
      setToken(result.token);
      setPassword('');
      setStatusMessage(`Signed in as ${result.user.fullName}`);
    } catch (err) {
      setStatusMessage(err instanceof Error ? err.message : 'Sign-in unavailable offline.');
    }
  }

  async function handleSyncSession() {
    if (!token) return;
    setStatusMessage(null);
    try {
      await apiClient.saveSession(
        {
          title: "Ohm's Law Lab Session",
          mode: 'free-exploration',
          measurements: [...measurements],
          guidedStepIndex: completedStepsCount,
          completed: completedStepsCount >= 5 && measurements.length >= 2,
          assessmentResult,
        },
        token
      );
      setStatusMessage('Progress saved to VirtualLab server.');
    } catch (err) {
      setStatusMessage(err instanceof Error ? err.message : 'Unable to sync right now.');
    }
  }

  return (
    <section className="controls-panel" aria-label="Student account and cloud sync">
      <div className="data-header">
        <strong>
          {user
            ? `Student: ${user.fullName} (Grade ${user.gradeLevel})`
            : 'Guest Lab Mode (Offline-Ready)'}
        </strong>

        {user ? (
          <div className="data-actions">
            <button
              type="button"
              className="control-btn control-btn-active"
              onClick={handleSyncSession}
            >
              Save to Cloud
            </button>
            <button
              type="button"
              className="control-btn control-btn-secondary"
              onClick={() => {
                setUser(null);
                setToken(null);
                setStatusMessage('Signed out. Local progress remains saved.');
              }}
            >
              Sign Out
            </button>
          </div>
        ) : (
          <form className="data-actions" onSubmit={handleLogin}>
            <input
              type="email"
              aria-label="Student email"
              placeholder="student@school.edu.et"
              className="table-note-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              aria-label="Password"
              placeholder="Password"
              className="table-note-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button type="submit" className="control-btn">
              Sign In
            </button>
          </form>
        )}
      </div>

      {statusMessage && (
        <span role="status" className="instrument-subvalue">
          {statusMessage}
        </span>
      )}
    </section>
  );
}
