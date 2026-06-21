import { useEffect, useRef, useState } from 'react';
import { DIFFICULTIES, formatTime } from '../data/gameData';

function saveResult(config, finalTime, mismatches, gameStatus) {
  try {
    const key = `mm_scores_${config.difficulty}`;
    const scores = JSON.parse(localStorage.getItem(key) || '[]');
    if (gameStatus === 'won') {
      scores.push({
        time: finalTime,
        mismatches,
        date: new Date().toLocaleDateString(),
        useTimer: config.useTimer || false,
        timerDuration: config.timerDuration || null,
      });
      scores.sort((a, b) => a.mismatches - b.mismatches || a.time - b.time);
      localStorage.setItem(key, JSON.stringify(scores.slice(0, 10)));
    }

    // Update streak
    const streakKey = 'mm_streak';
    const streakData = JSON.parse(localStorage.getItem(streakKey) || '{}');
    const today = new Date().toDateString();
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    if (streakData.lastPlayed !== today) {
      const newCount = streakData.lastPlayed === yesterday ? (streakData.count || 0) + 1 : 1;
      localStorage.setItem(streakKey, JSON.stringify({ lastPlayed: today, count: newCount }));
    }

    // Update total stats
    const statsKey = 'mm_stats';
    const stats = JSON.parse(localStorage.getItem(statsKey) || '{}');
    stats.gamesPlayed = (stats.gamesPlayed || 0) + 1;
    if (gameStatus === 'won') stats.gamesWon = (stats.gamesWon || 0) + 1;
    localStorage.setItem(statsKey, JSON.stringify(stats));
  } catch {}
}

export default function EndPage({ result, config, onPlayAgain, onHome }) {
  const [streak, setStreak] = useState(0);
  const hasSaved = useRef(false);
  const diff = DIFFICULTIES[config.difficulty];
  const won = result.gameStatus === 'won';

  useEffect(() => {
    if (hasSaved.current) return;
    hasSaved.current = true;
    saveResult(config, result.finalTime, result.mismatches, result.gameStatus);
    try {
      const data = JSON.parse(localStorage.getItem('mm_streak') || '{}');
      setStreak(data.count || 0);
    } catch {}
  }, []);

  return (
    <div className="end-page">
      <div className="end-card">
        <div className="end-icon">{won ? '🎉' : '⏰'}</div>

        <h1 className="end-headline">
          {won ? 'Wonderful!' : "Time's Up!"}
        </h1>

        <p className="end-subtitle">
          {won
            ? `All ${config.pairs} pairs matched!`
            : `You matched ${result.pairsMatched} of ${config.pairs} pairs before time ran out.`}
        </p>

        {won && (
          <div className="stars-row">
            {[1, 2, 3].map((s) => (
              <span
                key={s}
                className={`star ${result.stars >= s ? 'star-filled' : 'star-empty'}`}
              >
                ★
              </span>
            ))}
          </div>
        )}

        <div className="end-stats">
          <div className="end-stat">
            <span className="end-stat-label">Pairs matched</span>
            <span className="end-stat-value">
              {won ? config.pairs : result.pairsMatched} / {config.pairs}
            </span>
          </div>
          <div className="end-stat">
            <span className="end-stat-label">Time</span>
            <span className="end-stat-value">{formatTime(result.finalTime)}</span>
          </div>
          <div className="end-stat">
            <span className="end-stat-label">Mismatches</span>
            <span className="end-stat-value">{result.mismatches}</span>
          </div>
          <div className="end-stat">
            <span className="end-stat-label">Level</span>
            <span className="end-stat-value">{diff.name}</span>
          </div>
        </div>

        {won && streak > 0 && (
          <p className="end-streak">🔥 {streak}-day streak — Keep it up!</p>
        )}

        <div className="end-actions">
          <button className="btn btn-primary btn-lg" onClick={onPlayAgain}>
            Play Again
          </button>
          <button className="btn btn-ghost btn-lg" onClick={onHome}>
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}
