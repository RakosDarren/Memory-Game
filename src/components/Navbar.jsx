export default function Navbar({ view, onNav, gameConfig, gameState }) {
  const isInGame = view === 'game';
  const pairsMatched = gameState ? gameState.matched.length / 2 : 0;
  const totalPairs = gameConfig ? gameConfig.pairs : 0;

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <button className="nav-logo" onClick={() => !isInGame && onNav('home')}>
          <span className="nav-logo-icon">🧠</span>
          <span className="nav-logo-text">MemoryMatch</span>
        </button>

        <nav className="nav-links">
          {isInGame ? (
            <span className="nav-game-progress">
              Pairs: <strong>{pairsMatched} / {totalPairs}</strong>
            </span>
          ) : (
            <>
              <button
                className={`nav-link ${view === 'home' ? 'active' : ''}`}
                onClick={() => onNav('home')}
              >
                Play
              </button>
              <button
                className={`nav-link ${view === 'leaderboard' ? 'active' : ''}`}
                onClick={() => onNav('leaderboard')}
              >
                Leaderboard
              </button>
              <button
                className={`nav-link ${view === 'stats' ? 'active' : ''}`}
                onClick={() => onNav('stats')}
              >
                My Stats
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
