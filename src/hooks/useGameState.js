import { useState, useEffect, useRef, useCallback } from 'react';
import { shuffleCards, calcStars } from '../data/gameData';

export function useGameState(config) {
  const { difficulty, theme, useTimer, timerDuration } = config;

  const [cards] = useState(() => shuffleCards(theme, config.pairs));
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [mismatches, setMismatches] = useState(0);
  const [moves, setMoves] = useState(0);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [timeLeft, setTimeLeft] = useState(timerDuration);
  const [gameStatus, setGameStatus] = useState('playing');
  // Two non-matching cards are face-up, waiting for 5s timeout or next click
  const [awaitingFlipBack, setAwaitingFlipBack] = useState(false);
  // True during the 600ms after a match is confirmed, before cards are cleared
  const matchPendingRef = useRef(false);

  const timerRef = useRef(null);
  const flipBackRef = useRef(null);

  useEffect(() => {
    if (gameStatus !== 'playing') {
      clearInterval(timerRef.current);
      return;
    }
    if (useTimer && timerDuration) {
      timerRef.current = setInterval(() => {
        setTimeLeft((t) => {
          if (t <= 1) { clearInterval(timerRef.current); setGameStatus('lost'); return 0; }
          return t - 1;
        });
      }, 1000);
    } else {
      timerRef.current = setInterval(() => setTimeElapsed((t) => t + 1), 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [gameStatus, useTimer, timerDuration]);

  useEffect(() => () => {
    clearInterval(timerRef.current);
    clearTimeout(flipBackRef.current);
  }, []);

  const flipCard = useCallback((cardId) => {
    if (gameStatus !== 'playing') return;
    if (matchPendingRef.current) return;
    if (matched.includes(cardId)) return;
    if (flipped.includes(cardId)) return;

    // Two mismatched cards are showing — flip them back immediately and start fresh
    if (awaitingFlipBack) {
      clearTimeout(flipBackRef.current);
      setAwaitingFlipBack(false);
      setFlipped([cardId]);
      return;
    }

    // First card of a new pair
    if (flipped.length === 0) {
      setFlipped([cardId]);
      return;
    }

    // Second card of a pair
    const firstId = flipped[0];
    const newFlipped = [firstId, cardId];
    setFlipped(newFlipped);
    setMoves((m) => m + 1);

    if (cards[firstId].emoji === cards[cardId].emoji) {
      // Match — block input during the brief confirmation pause
      matchPendingRef.current = true;
      setTimeout(() => {
        setMatched((prev) => {
          const next = [...prev, firstId, cardId];
          if (next.length === cards.length) setGameStatus('won');
          return next;
        });
        setFlipped([]);
        matchPendingRef.current = false;
      }, 600);
    } else {
      // No match — count mismatch and keep cards visible for 5s or until next click
      setMismatches((m) => m + 1);
      setAwaitingFlipBack(true);
      flipBackRef.current = setTimeout(() => {
        setFlipped([]);
        setAwaitingFlipBack(false);
      }, 5000);
    }
  }, [gameStatus, flipped, matched, cards, awaitingFlipBack]);

  const stars = gameStatus === 'won' ? calcStars(difficulty, mismatches) : 0;
  const finalTime = useTimer && timerDuration ? timerDuration - timeLeft : timeElapsed;

  return {
    cards, flipped, matched, mismatches, moves,
    timeElapsed, timeLeft, gameStatus, stars, finalTime, flipCard, awaitingFlipBack,
  };
}
