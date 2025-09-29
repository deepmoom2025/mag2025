import React, { useState, useEffect, useCallback, useRef } from 'react';
import { ActivityProps } from '../../types';
import { Difficulty } from './MemoryGame';

const EMOJI_POOL = ['🍎', '🍌', '🍇', '🍓', '🚗', '✈️', '⛵️', '🚀', '🐶', '🐱', '🐭', '🐰', '☀️', '🌙', '⭐', '☁️'];

const DIFFICULTY_CONFIG = {
  easy: { itemsToShow: 3, options: 2, memorizationTime: 3000 },
  medium: { itemsToShow: 4, options: 3, memorizationTime: 4000 },
  hard: { itemsToShow: 5, options: 4, memorizationTime: 5000 },
  expert: { itemsToShow: 6, options: 5, memorizationTime: 5000 },
};

const shuffleArray = <T,>(array: T[]): T[] => {
  return [...array].sort(() => Math.random() - 0.5);
};

interface WhatsMissingGameProps extends ActivityProps {
    difficulty: Difficulty;
}

const WhatsMissingGame: React.FC<WhatsMissingGameProps> = ({ onCorrect, playSound, difficulty }) => {
  const [gameState, setGameState] = useState<'memorizing' | 'guessing' | 'feedback'>('memorizing');
  const [items, setItems] = useState<string[]>([]);
  const [missingItem, setMissingItem] = useState<string | null>(null);
  const [options, setOptions] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const timeoutRef = useRef<number | null>(null);
  const config = DIFFICULTY_CONFIG[difficulty];

  const generateNewRound = useCallback(() => {
    setFeedback(null);
    setGameState('memorizing');

    const shuffledPool = shuffleArray(EMOJI_POOL);
    const newItems = shuffledPool.slice(0, config.itemsToShow);
    const itemToMiss = newItems[Math.floor(Math.random() * newItems.length)];
    
    setItems(newItems);
    setMissingItem(itemToMiss);

    const otherOptionsPool = shuffledPool.filter(i => !newItems.includes(i));
    const otherOptions = shuffleArray(otherOptionsPool).slice(0, config.options - 1);
    const shuffledOptions = shuffleArray([itemToMiss, ...otherOptions]);
    setOptions(shuffledOptions);

    timeoutRef.current = window.setTimeout(() => {
      setGameState('guessing');
    }, config.memorizationTime);

  }, [config]);

  useEffect(() => {
    generateNewRound();
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [generateNewRound]);
  
  const handleOptionClick = (option: string) => {
    if (gameState !== 'guessing') return;

    setGameState('feedback');

    if (option === missingItem) {
      playSound('success');
      setFeedback('correct');
      onCorrect();
      timeoutRef.current = window.setTimeout(generateNewRound, 1500);
    } else {
      playSound('fail');
      setFeedback('wrong');
      timeoutRef.current = window.setTimeout(generateNewRound, 2000);
    }
  };

  const renderContent = () => {
    switch (gameState) {
      case 'memorizing':
        return (
          <>
            <h3 className="text-2xl font-bold text-blue-800 animate-pulse">تذكر هذه الأشياء!</h3>
            <div className="flex flex-wrap justify-center gap-4 p-4 bg-white/50 rounded-lg min-h-[120px]">
              {items.map((item, index) => (
                <div key={index} className="w-24 h-24 bg-white rounded-lg shadow-md flex items-center justify-center text-6xl animate-popup">
                  {item}
                </div>
              ))}
            </div>
          </>
        );
      case 'guessing':
      case 'feedback':
        const itemsToShow = items.filter(item => item !== missingItem);
        return (
          <>
            <h3 className="text-2xl font-bold text-blue-800">ما هو الشيء المفقود؟</h3>
            <div className="flex flex-wrap justify-center gap-4 p-4 bg-white/50 rounded-lg min-h-[120px]">
              {itemsToShow.map((item, index) => (
                <div key={index} className="w-24 h-24 bg-white rounded-lg shadow-md flex items-center justify-center text-6xl">
                  {item}
                </div>
              ))}
               <div className="w-24 h-24 bg-gray-300 rounded-lg flex items-center justify-center text-6xl font-bold text-gray-500">?</div>
            </div>
            <div className="flex flex-wrap justify-center gap-4 mt-4">
              {options.map((option) => (
                <button
                  key={option}
                  onClick={() => handleOptionClick(option)}
                  disabled={gameState === 'feedback'}
                  className={`w-24 h-24 bg-purple-500 text-white font-bold text-6xl rounded-2xl transition-all duration-150 border-b-8 border-purple-700 hover:-translate-y-1 active:translate-y-1 active:border-b-4 active:brightness-95 disabled:opacity-50 disabled:transform-none disabled:cursor-not-allowed
                    ${feedback === 'correct' && option === missingItem ? 'bg-green-500 border-green-700 animate-bounce' : ''}
                    ${feedback === 'wrong' && option !== missingItem ? 'opacity-50' : ''}
                  `}
                >
                  {option}
                </button>
              ))}
            </div>
             {feedback === 'wrong' && <p className="text-red-600 font-bold text-2xl">الإجابة الصحيحة كانت {missingItem}!</p>}
          </>
        );
    }
  };
  
  return (
    <div className="flex flex-col items-center gap-6">
      {renderContent()}
    </div>
  );
};

export default WhatsMissingGame;