export default function HowToPlayPage({ onBack }) {
  return (
    <div className="info-page">
      <div className="info-content">
        <h1 className="info-heading">How to Play</h1>

        <div className="how-steps">
          <div className="how-step">
            <div className="step-circle">1</div>
            <div className="step-text">
              <h3>Choose your level</h3>
              <p>Pick Beginner (6 pairs), Intermediate (8 pairs), or Advanced (15 pairs).</p>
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
              <h3>Flip & match</h3>
              <p>Click two cards to flip them. If they match, they stay revealed. If not, they flip back — remember where they were!</p>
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

        <div className="how-tips">
          <h2>Tips</h2>
          <ul className="tip-list">
            <li>🧠 Focus on the position of cards you've already seen</li>
            <li>⭐ Go for low mismatches to earn 3 stars</li>
            <li>⏱ Advanced mode has a timer — work quickly!</li>
            <li>🔥 Play daily to build your streak</li>
          </ul>
        </div>

        <div className="how-scoring">
          <h2>Scoring</h2>
          <div className="scoring-grid">
            <div className="scoring-item">
              <span className="scoring-stars">★★★</span>
              <span>0–2 mismatches (Beginner)</span>
            </div>
            <div className="scoring-item">
              <span className="scoring-stars">★★☆</span>
              <span>3–5 mismatches</span>
            </div>
            <div className="scoring-item">
              <span className="scoring-stars">★☆☆</span>
              <span>6+ mismatches</span>
            </div>
          </div>
        </div>

        <button className="btn btn-primary" onClick={onBack}>
          ← Back
        </button>
      </div>
    </div>
  );
}
