import { useState, useCallback } from 'react';
import Navbar from './components/Navbar';
import HomePage from './components/HomePage';
import SetupPage from './components/SetupPage';
import GamePage from './components/GamePage';
import EndPage from './components/EndPage';
import LeaderboardPage from './components/LeaderboardPage';
import StatsPage from './components/StatsPage';
import './App.css';

function App() {
  const [view, setView] = useState('home');
  const [gameConfig, setGameConfig] = useState(null);
  const [gameResult, setGameResult] = useState(null);
  const [gameState, setGameState] = useState(null);

  const navigate = (v) => setView(v);

  const startGame = (config) => {
    setGameConfig(config);
    setGameResult(null);
    setView('game');
  };

  const endGame = (result) => {
    setGameResult(result);
    setView('end');
  };

  const handleStateChange = useCallback((state) => {
    setGameState(state);
  }, []);

  const renderView = () => {
    switch (view) {
      case 'home':
        return <HomePage onPlay={() => navigate('setup')} />;
      case 'setup':
        return <SetupPage onStart={startGame} onBack={() => navigate('home')} />;
      case 'game':
        return (
          <GamePage
            config={gameConfig}
            onEnd={endGame}
            onQuit={() => navigate('home')}
            onStateChange={handleStateChange}
          />
        );
      case 'end':
        return (
          <EndPage
            result={gameResult}
            config={gameConfig}
            onPlayAgain={() => startGame(gameConfig)}
            onHome={() => navigate('home')}
          />
        );
      case 'leaderboard':
        return <LeaderboardPage onBack={() => navigate('home')} />;
      case 'stats':
        return <StatsPage onBack={() => navigate('home')} />;
      default:
        return <HomePage onPlay={() => navigate('setup')} />;
    }
  };

  return (
    <div className="app">
      <Navbar
        view={view}
        onNav={navigate}
        gameConfig={gameConfig}
        gameState={gameState}
      />
      <main className="main-content">
        {renderView()}
      </main>
    </div>
  );
}

export default App;
