import { useState } from 'react';
import { THEMES, DIFFICULTIES, formatTime } from '../data/gameData';

export default function SetupPage({ onStart, onBack }) {
  const [step, setStep] = useState(1);
  const [selectedDifficulty, setSelectedDifficulty] = useState('beginner');
  const [selectedTheme, setSelectedTheme] = useState('nature');
  const [useTimer, setUseTimer] = useState(false);
  const [timerDuration, setTimerDuration] = useState(DIFFICULTIES.beginner.defaultTimer);

  const difficulty = DIFFICULTIES[selectedDifficulty];
  const theme = THEMES[selectedTheme];

  const handleDifficultySelect = (key) => {
    setSelectedDifficulty(key);
    setTimerDuration(DIFFICULTIES[key].defaultTimer);
  };

  const handleNext = () => {
    if (step === 1) setStep(2);
  };

  const handleStart = () => {
    onStart({
      difficulty: selectedDifficulty,
      theme: selectedTheme,
      pairs: difficulty.pairs,
      cols: difficulty.cols,
      useTimer,
      timerDuration: useTimer ? timerDuration : null,
    });
  };

  return (
    <div className="setup-page">
      <div className="setup-steps">
        <div className={`step-indicator ${step >= 1 ? 'active' : ''}`}>
          <span className="step-num">1</span>
          <span className="step-label">Difficulty</span>
        </div>
        <div className="step-connector" />
        <div className={`step-indicator ${step >= 2 ? 'active' : ''}`}>
          <span className="step-num">2</span>
          <span className="step-label">Theme</span>
        </div>
      </div>

      {step === 1 && (
        <div className="setup-panel">
          <h2 className="setup-heading">Choose difficulty</h2>
          <div className="difficulty-list">
            {Object.entries(DIFFICULTIES).map(([key, diff]) => (
              <button
                key={key}
                className={`difficulty-option ${selectedDifficulty === key ? 'selected' : ''}`}
                onClick={() => handleDifficultySelect(key)}
              >
                <div className="difficulty-info">
                  <div className="difficulty-grid-preview">
                    {Array.from({ length: Math.min(diff.pairs * 2, 12) }).map((_, i) => (
                      <div key={i} className="mini-card" />
                    ))}
                  </div>
                  <div className="difficulty-text">
                    <span className="difficulty-name">{diff.name}</span>
                    <span className="difficulty-label">{diff.label}</span>
                    <span className="difficulty-desc">{diff.description}</span>
                  </div>
                </div>
                {selectedDifficulty === key && <span className="check-icon">✓</span>}
              </button>
            ))}
          </div>

          <div className={`timer-section ${useTimer ? 'timer-active' : ''}`}>
            <label className="timer-toggle">
              <span className="timer-toggle-label">
                <span>⏱ Enable countdown timer</span>
                <span className="timer-sublabel">
                  {useTimer
                    ? `${formatTime(timerDuration)} · Countdown active`
                    : 'Adds time pressure'}
                </span>
              </span>
              <input
                type="checkbox"
                checked={useTimer}
                onChange={(e) => setUseTimer(e.target.checked)}
              />
              <span className="toggle-track">
                <span className="toggle-thumb" />
              </span>
            </label>
            {useTimer && (
              <div className="timer-duration-picker">
                <span className="duration-label">Duration</span>
                <div className="duration-options">
                  {[30, 60, 90, 120, 180].map((d) => (
                    <button
                      key={d}
                      type="button"
                      className={`duration-btn ${timerDuration === d ? 'selected' : ''}`}
                      onClick={() => setTimerDuration(d)}
                    >
                      {formatTime(d)}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="setup-actions">
            <button className="btn btn-ghost" onClick={onBack}>← Back</button>
            <button className="btn btn-primary btn-lg" onClick={handleNext}>
              Next — Choose Theme →
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="setup-panel">
          <h2 className="setup-heading">Pick a card theme</h2>
          <div className="theme-grid">
            {Object.entries(THEMES).map(([key, t]) => (
              <button
                key={key}
                className={`theme-option ${selectedTheme === key ? 'selected' : ''}`}
                onClick={() => setSelectedTheme(key)}
              >
                <div className="theme-preview-grid">
                  {t.preview.slice(0, 4).map((emoji, i) => (
                    <div key={i} className="theme-preview-card">{emoji}</div>
                  ))}
                </div>
                <span className="theme-name">{t.name}</span>
                {selectedTheme === key && <span className="theme-check">✓</span>}
              </button>
            ))}
          </div>

          <div className="theme-preview-strip">
            <span className="theme-preview-label">{theme.name} preview</span>
            <div className="theme-preview-row">
              {theme.preview.map((emoji, i) => (
                <span key={i} className="theme-preview-emoji">{emoji}</span>
              ))}
            </div>
          </div>

          <div className="setup-actions">
            <button className="btn btn-ghost" onClick={() => setStep(1)}>← Back</button>
            <button className="btn btn-primary btn-lg" onClick={handleStart}>
              Start Game →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
