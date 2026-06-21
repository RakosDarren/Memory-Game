import { useEffect } from 'react';
import { useGameState } from '../hooks/useGameState';
import { formatTime, DIFFICULTIES } from '../data/gameData';

function Card({ card, isFlipped, isMatched, onClick }) {
  return (
    <div
      className={`card-wrapper`}
      onClick={onClick}
      role="button"
      aria-label={isFlipped || isMatched ? card.emoji : 'Hidden card'}
      tabIndex={isMatched ? -1 : 0}
      onKeyDown={(e) => e.key === 'Enter' && onClick()}
    >
      <div className={`card ${isFlipped ? 'flipped' : ''} ${isMatched ? 'matched' : ''}`}>
        <div className="card-face card-back">
          <span className="card-back-pattern">✦</span>
        </div>
        <div className="card-face card-front">
          <span className="card-emoji">{card.emoji}</span>
        </div>
      </div>
    </div>
  );
}

export default function GamePage({ config, onEnd, onQuit, onStateChange }) {
  const {
    cards, flipped, matched, mismatches, moves,
    timeElapsed, timeLeft, gameStatus, stars, finalTime, flipCard,
  } = useGameState(config);

  const diff = DIFFICULTIES[config.difficulty];
  const pairsMatched = matched.length / 2;
  const totalPairs = config.pairs;

  useEffect(() => {
    if (onStateChange) onStateChange({ matched, flipCard });
  }, [matched.length]);

  useEffect(() => {
    if (gameStatus !== 'playing') {
      const timer = setTimeout(() => {
        onEnd({ stars, mismatches, moves, finalTime, gameStatus, pairsMatched });
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [gameStatus]);

  const showTimer = config.useTimer && config.timerDuration;
  const isLowTime = showTimer && timeLeft <= 15;

  return (
    <div className="game-page">
      <div className="game-layout">
        <div className="game-board-area">
          <div
            className="card-grid"
            style={{ '--cols': config.cols }}
          >
            {cards.map((card) => (
              <Card
                key={card.id}
                card={card}
                isFlipped={flipped.includes(card.id)}
                isMatched={matched.includes(card.id)}
                onClick={() => flipCard(card.id)}
              />
            ))}
          </div>
        </div>

        <aside className="game-sidebar">
          <div className="sidebar-stat">
            <span className="stat-label">Pairs</span>
            <span className="stat-value">{pairsMatched}/{totalPairs}</span>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${(pairsMatched / totalPairs) * 100}%` }}
              />
            </div>
          </div>

          <div className="sidebar-stat">
            <span className="stat-label">Moves</span>
            <span className="stat-value">{moves}</span>
          </div>

          <div className={`sidebar-stat ${isLowTime ? 'low-time' : ''}`}>
            <span className="stat-label">
              {showTimer ? 'Time left' : 'Time'}
            </span>
            <span className="stat-value timer-display">
              {showTimer ? formatTime(timeLeft) : formatTime(timeElapsed)}
            </span>
          </div>

          <div className="sidebar-stat">
            <span className="stat-label">Level</span>
            <span className="stat-value stat-badge">{diff.name}</span>
          </div>

          <button className="btn btn-outline btn-sm quit-btn" onClick={onQuit}>
            Quit Game
          </button>
        </aside>
      </div>

      {gameStatus === 'lost' && (
        <div className="game-overlay">
          <div className="overlay-content">
            <p className="overlay-icon">⏰</p>
            <h2>Time's up!</h2>
            <p>You matched {pairsMatched} of {totalPairs} pairs</p>
          </div>
        </div>
      )}
    </div>
  );
}
