import { useState, useEffect } from 'react';
import { DIFFICULTIES, formatTime } from '../data/gameData';

function getAllStats() {
  try {
    const stats = JSON.parse(localStorage.getItem('mm_stats') || '{}');
    const streak = JSON.parse(localStorage.getItem('mm_streak') || '{}');
    const scores = Object.keys(DIFFICULTIES).reduce((acc, diff) => {
      const s = JSON.parse(localStorage.getItem(`mm_scores_${diff}`) || '[]');
      acc[diff] = s;
      return acc;
    }, {});
    return { stats, streak, scores };
  } catch {
    return { stats: {}, streak: {}, scores: {} };
  }
}

export default function StatsPage({ onBack }) {
  const [diff, setDiff] = useState('beginner');
  const [data, setData] = useState({ stats: {}, streak: {}, scores: {} });

  useEffect(() => {
    setData(getAllStats());
  }, []);

  const { stats, streak, scores } = data;
  const gamesPlayed = stats.gamesPlayed || 0;
  const gamesWon = stats.gamesWon || 0;
  const winRate = gamesPlayed > 0 ? Math.round((gamesWon / gamesPlayed) * 100) : 0;
  const leaderboardScores = scores[diff] || [];

  return (
    <div className="info-page">
      <div className="info-content">
        <h1 className="info-heading">My Stats</h1>

        <div className="stats-overview">
          <div className="stat-bubble">
            <span className="stat-bubble-value">{gamesPlayed}</span>
            <span className="stat-bubble-label">Games Played</span>
          </div>
          <div className="stat-bubble">
            <span className="stat-bubble-value">{gamesWon}</span>
            <span className="stat-bubble-label">Games Won</span>
          </div>
          <div className="stat-bubble">
            <span className="stat-bubble-value">{winRate}%</span>
            <span className="stat-bubble-label">Win Rate</span>
          </div>
          <div className="stat-bubble">
            <span className="stat-bubble-value">🔥 {streak.count || 0}</span>
            <span className="stat-bubble-label">Day Streak</span>
          </div>
        </div>

        <h2 className="stats-section-heading">Best Times per Level</h2>
        <div className="best-times">
          {Object.entries(DIFFICULTIES).map(([key, d]) => {
            const levelScores = scores[key] || [];
            const best = levelScores[0];
            return (
              <div key={key} className="best-time-card">
                <span className="best-time-level">{d.name}</span>
                <span className="best-time-value">{best ? formatTime(best.time) : '—'}</span>
                <span className="best-time-sub">{best ? `${best.mismatches} mismatches` : 'No record yet'}</span>
              </div>
            );
          })}
        </div>

        <h2 className="stats-section-heading">Score History</h2>
        <div className="tab-row">
          {Object.keys(DIFFICULTIES).map((key) => (
            <button
              key={key}
              className={`tab-btn ${diff === key ? 'active' : ''}`}
              onClick={() => setDiff(key)}
            >
              {DIFFICULTIES[key].name}
            </button>
          ))}
        </div>

        {leaderboardScores.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon">🏆</span>
            <p>No scores yet for {DIFFICULTIES[diff].name}.</p>
            <p className="empty-sub">Play a game to set your first record!</p>
          </div>
        ) : (
          <div className="score-list">
            <div className="score-header">
              <span>#</span>
              <span>Date</span>
              <span>Time</span>
              <span>Mismatches</span>
              <span>Timer</span>
            </div>
            {leaderboardScores.map((s, i) => (
              <div key={i} className={`score-row ${i === 0 ? 'score-top' : ''}`}>
                <span className="rank">
                  {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `#${i + 1}`}
                </span>
                <span>{s.date}</span>
                <span className="score-time">{formatTime(s.time)}</span>
                <span>{s.mismatches}</span>
                <span>{s.timerDuration ? `⏱ ${formatTime(s.timerDuration)}` : '—'}</span>
              </div>
            ))}
          </div>
        )}

        <button className="btn btn-ghost" onClick={onBack}>← Back</button>
      </div>
    </div>
  );
}
