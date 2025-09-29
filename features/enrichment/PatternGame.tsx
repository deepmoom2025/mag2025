import React, { useState, useEffect, useCallback } from 'react';
import { ActivityProps } from '../../types';
import { Difficulty } from './MemoryGame';

const ALL_COLORS = [
  { id: 'green', color: 'bg-green-500', hover: 'hover:bg-green-600' },
  { id: 'red', color: 'bg-red-500', hover: 'hover:bg-red-600' },
  { id: 'yellow', color: 'bg-yellow-400', hover: 'hover:bg-yellow-500' },
  { id: 'blue', color: 'bg-blue-500', hover: 'hover:bg-blue-600' },
  { id: 'purple', color: 'bg-purple-500', hover: 'hover:bg-purple-600' },
  { id: 'pink', color: 'bg-pink-500', hover: 'hover:bg-pink-600' },
  { id: 'orange', color: 'bg-orange-500', hover: 'hover:bg-orange-600' },
  { id: 'teal', color: 'bg-teal-500', hover: 'hover:bg-teal-600' },
  { id: 'indigo', color: 'bg-indigo-500', hover: 'hover:bg-indigo-600' },
];

const DIFFICULTY_CONFIG = {
  easy: { colors: ALL_COLORS.slice(0, 4), speed: 800, grid: 'grid-cols-2', size: 'w-64 h-64 md:w-80 md:h-80' },
  medium: { colors: ALL_COLORS.slice(0, 6), speed: 650, grid: 'grid-cols-3', size: 'w-80 h-56 md:w-[26rem] md:h-80' },
  hard: { colors: ALL_COLORS.slice(0, 9), speed: 500, grid: 'grid-cols-3', size: 'w-80 h-80 md:w-[26rem] md:h-[26rem]' },
  expert: { colors: ALL_COLORS.slice(0, 9), speed: 400, grid: 'grid-cols-3', size: 'w-80 h-80 md:w-[26rem] md:h-[26rem]' }
};

interface PatternGameProps extends ActivityProps {
    difficulty: Difficulty;
}

const PatternGame: React.FC<PatternGameProps> = ({ onCorrect, playSound, difficulty }) => {
  const [sequence, setSequence] = useState<string[]>([]);
  const [playerSequence, setPlayerSequence] = useState<string[]>([]);
  const [activeColor, setActiveColor] = useState<string | null>(null);
  const [gameState, setGameState] = useState<'idle' | 'watching' | 'playing' | 'gameOver'>('idle');

  const config = DIFFICULTY_CONFIG[difficulty];
  const score = sequence.length > 0 ? sequence.length - 1 : 0;

  const playSequence = useCallback(() => {
    let i = 0;
    const interval = setInterval(() => {
      setActiveColor(sequence[i]);
      playSound('click'); 

      setTimeout(() => setActiveColor(null), config.speed / 2);
      i++;
      if (i >= sequence.length) {
        clearInterval(interval);
        setGameState('playing');
      }
    }, config.speed);
  }, [sequence, playSound, config.speed]);

  const nextRound = useCallback(() => {
    setPlayerSequence([]);
    const nextColor = config.colors[Math.floor(Math.random() * config.colors.length)].id;
    setSequence(prev => [...prev, nextColor]);
    setGameState('watching');
  }, [config.colors]);
  
  const startGame = useCallback(() => {
    playSound('click');
    setSequence([]);
    setPlayerSequence([]);
    setGameState('idle');
    setTimeout(nextRound, 500);
  }, [nextRound, playSound]);

  useEffect(() => {
    startGame();
  }, [difficulty, startGame]);

  useEffect(() => {
    if (gameState === 'watching' && sequence.length > 0) {
      setTimeout(playSequence, 1000);
    }
  }, [gameState, sequence, playSequence]);

  const handleColorClick = (colorId: string) => {
    if (gameState !== 'playing') return;

    playSound('click');
    const newPlayerSequence = [...playerSequence, colorId];

    if (sequence[newPlayerSequence.length - 1] !== colorId) {
      playSound('fail');
      setGameState('gameOver');
      return;
    }

    setPlayerSequence(newPlayerSequence);

    if (newPlayerSequence.length === sequence.length) {
      playSound('success');
      onCorrect();
      setTimeout(nextRound, 1000);
    }
  };

  const getMessage = () => {
    switch (gameState) {
      case 'watching': return 'انتبه جيداً...';
      case 'playing': return 'دورك الآن!';
      case 'gameOver': return 'لقد أخطأت! حاول مجدداً.';
      default: return 'اضغط "ابدأ" لتلعب';
    }
  };

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="w-full flex justify-between items-center bg-white/50 p-3 rounded-xl shadow-inner">
        <h3 className="text-xl font-bold text-blue-800">{getMessage()}</h3>
        <p className="text-2xl font-black bg-yellow-400 text-white px-4 py-1 rounded-lg">النقاط: {score}</p>
      </div>
      
      {gameState === 'idle' || gameState === 'gameOver' ? (
        <div className={`flex flex-col items-center justify-center ${config.size}`}>
            <button onClick={startGame} className="bg-green-500 text-white font-bold py-4 px-8 text-2xl rounded-lg hover:bg-green-600 active:bg-green-700 active:scale-95 transition-all">
            {gameState === 'gameOver' ? 'العب مرة أخرى' : 'ابدأ اللعبة'}
            </button>
        </div>
      ) : (
        <div className={`grid ${config.grid} gap-4 ${config.size}`}>
          {config.colors.map(({ id, color, hover }) => (
            <button
              key={id}
              onClick={() => handleColorClick(id)}
              disabled={gameState !== 'playing'}
              className={`w-full h-full rounded-2xl shadow-lg transition-all duration-200 transform ${hover} active:brightness-90 disabled:opacity-70 ${activeColor === id ? 'scale-110 brightness-125' : ''} ${color}`}
              aria-label={`Color button ${id}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default PatternGame;