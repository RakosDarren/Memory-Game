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
  const [data, setData] = useState({ stats: {}, streak: {}, scores: {} });

  useEffect(() => {
    setData(getAllStats());
  }, []);

  const { stats, streak, scores } = data;
  const gamesPlayed = stats.gamesPlayed || 0;
  const gamesWon = stats.gamesWon || 0;
  const winRate = gamesPlayed > 0 ? Math.round((gamesWon / gamesPlayed) * 100) : 0;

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
          {Object.entries(DIFFICULTIES).map(([key, diff]) => {
            const levelScores = scores[key] || [];
            const best = levelScores[0];
            return (
              <div key={key} className="best-time-card">
                <span className="best-time-level">{diff.name}</span>
                <span className="best-time-value">
                  {best ? formatTime(best.time) : '—'}
                </span>
                <span className="best-time-sub">
                  {best ? `${best.mismatches} mismatches` : 'No record yet'}
                </span>
              </div>
            );
          })}
        </div>

        <button className="btn btn-ghost" onClick={onBack}>← Back</button>
      </div>
    </div>
  );
}
