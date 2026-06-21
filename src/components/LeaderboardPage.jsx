import { useState } from 'react';
import { DIFFICULTIES, formatTime } from '../data/gameData';

function getScores(difficulty) {
  try {
    return JSON.parse(localStorage.getItem(`mm_scores_${difficulty}`) || '[]');
  } catch {
    return [];
  }
}

export default function LeaderboardPage({ onBack }) {
  const [tab, setTab] = useState('beginner');
  const scores = getScores(tab);

  return (
    <div className="info-page">
      <div className="info-content">
        <h1 className="info-heading">Leaderboard</h1>
        <p className="info-subtitle">Your personal best scores</p>

        <div className="tab-row">
          {Object.keys(DIFFICULTIES).map((key) => (
            <button
              key={key}
              className={`tab-btn ${tab === key ? 'active' : ''}`}
              onClick={() => setTab(key)}
            >
              {DIFFICULTIES[key].name}
            </button>
          ))}
        </div>

        {scores.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon">🏆</span>
            <p>No scores yet for {DIFFICULTIES[tab].name}.</p>
            <p className="empty-sub">Play a game to set your first record!</p>
          </div>
        ) : (
          <div className="score-list">
            <div className="score-header">
              <span>#</span>
              <span>Date</span>
              <span>Time</span>
              <span>Mismatches</span>
            </div>
            {scores.map((s, i) => (
              <div key={i} className={`score-row ${i === 0 ? 'score-top' : ''}`}>
                <span className="rank">
                  {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `#${i + 1}`}
                </span>
                <span>{s.date}</span>
                <span className="score-time">{formatTime(s.time)}</span>
                <span>{s.mismatches}</span>
              </div>
            ))}
          </div>
        )}

        <button className="btn btn-ghost" onClick={onBack}>← Back</button>
      </div>
    </div>
  );
}
