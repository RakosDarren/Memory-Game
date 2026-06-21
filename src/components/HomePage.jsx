import { useEffect, useState } from 'react';

function getStreak() {
  try {
    const data = JSON.parse(localStorage.getItem('mm_streak') || '{}');
    const today = new Date().toDateString();
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    if (data.lastPlayed === today) return data.count || 0;
    if (data.lastPlayed === yesterday) return data.count || 0;
    return 0;
  } catch {
    return 0;
  }
}

export default function HomePage({ onPlay }) {
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    setStreak(getStreak());
  }, []);

  const scrollToHowTo = () => {
    const el = document.getElementById('how-to-play');
    if (!el) return;
    const targetY = el.getBoundingClientRect().top + window.scrollY - 68;
    const startY = window.scrollY;
    const dist = targetY - startY;
    if (dist === 0) return;
    const duration = 600;
    let startTime = null;
    const ease = t => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
    const step = (ts) => {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      window.scrollTo(0, startY + dist * ease(progress));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  return (
    <div className="home-page">
      {/* ── Hero ── */}
      <div className="home-content">
        <div className="home-text">
          <p className="home-eyebrow">Daily Brain Training</p>
          <h1 className="home-headline">
            Exercise your<br />memory
          </h1>
          <p className="home-description">
            Match pairs of cards at your own pace. No timers, no pressure — unless you want them.
          </p>
          <div className="home-actions">
            <button className="btn btn-primary btn-lg" onClick={onPlay}>
              Start Playing
            </button>
            <button className="btn btn-ghost btn-lg" onClick={scrollToHowTo}>
              How It Works
            </button>
          </div>
          {streak > 0 && (
            <p className="home-streak">
              🔥 {streak}-day streak — keep going!
            </p>
          )}
        </div>

        <div className="home-preview">
          <div className="preview-grid">
            {['🌿', '🌸', '🦋', '🌾', '🌻', '🍄', '🌺', '🍀', '🌴'].map((emoji, i) => (
              <div
                key={i}
                className={`preview-card ${i % 3 === 0 ? 'preview-revealed' : ''}`}
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                {i % 3 === 0 ? emoji : ''}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Feature strip ── */}
      <div className="home-features">
        <div className="feature-card">
          <span className="feature-icon">🎯</span>
          <h3>Multiple Levels</h3>
          <p>Beginner to Advanced — choose your challenge</p>
        </div>
        <div className="feature-card">
          <span className="feature-icon">🎨</span>
          <h3>4 Themes</h3>
          <p>Nature, Ocean, Animals, or Abstract cards</p>
        </div>
        <div className="feature-card">
          <span className="feature-icon">🏆</span>
          <h3>Leaderboard</h3>
          <p>Track your best times and climb the ranks</p>
        </div>
      </div>

      {/* ── How to Play ── */}
      <section id="how-to-play" className="home-howtoplay">
        <h2 className="home-section-heading">How to Play</h2>

        <div className="how-steps">
          <div className="how-step">
            <div className="step-circle">1</div>
            <div className="step-text">
              <h3>Choose your level</h3>
              <p>Pick Beginner (6 pairs), Intermediate (8 pairs), or Advanced (15 pairs). Enable a countdown timer on any level for extra challenge.</p>
            </div>
          </div>
          <div className="how-step">
            <div className="step-circle">2</div>
            <div className="step-text">
              <h3>Pick a theme</h3>
              <p>Select Nature, Ocean, Animals, or Abstract card illustrations.</p>
            </div>
          </div>
          <div className="how-step">
            <div className="step-circle">3</div>
            <div className="step-text">
              <h3>Flip &amp; match</h3>
              <p>Click two cards to flip them. If they match, they stay revealed. If not, they stay face-up for 5 seconds — memorize their positions! Click any card early to dismiss them.</p>
            </div>
          </div>
          <div className="how-step">
            <div className="step-circle">4</div>
            <div className="step-text">
              <h3>Collect stars</h3>
              <p>Earn up to 3 stars based on how few mismatches you make. Fewer mistakes = more stars.</p>
            </div>
          </div>
        </div>

        <div className="home-tips">
          <h3>Tips</h3>
          <ul className="tip-list">
            <li>🧠 Focus on the position of cards you've already seen</li>
            <li>⭐ Go for low mismatches to earn 3 stars</li>
            <li>⏱ Turn on the timer for any difficulty to add pressure</li>
            <li>🔥 Play daily to build your streak</li>
          </ul>
        </div>

        <button className="btn btn-primary btn-lg home-play-cta" onClick={onPlay}>
          Ready? Start Playing →
        </button>
      </section>
    </div>
  );
}
