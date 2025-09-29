import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ActivityProps } from '../../types';
import { Difficulty } from './MemoryGame';

const EMOJI_SETS = {
  easy: ['🐶', '🐱', '🐭', '🐰'], // 4 pairs
  medium: ['🐶', '🐱', '🐭', '🐰', '🦊', '🐻'], // 6 pairs
  hard: ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼'], // 8 pairs
  expert: ['🐶', '🐱', '🐭', '🐰', '🦊', '🐻', '🐼', '🐨', '🐯', '🦁'], // 10 pairs
};

const shuffle = <T,>(array: T[]) => [...array].sort(() => Math.random() - 0.5);

interface MatchingPairsGameProps extends ActivityProps {
    difficulty: Difficulty;
}

const MatchingPairsGame: React.FC<MatchingPairsGameProps> = ({ onCorrect, playSound, difficulty }) => {
  const [cards, setCards] = useState<{ id: number, emoji: string, isFlipped: boolean, isMatched: boolean }[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [isChecking, setIsChecking] = useState(false);
  const matchedPairs = useRef(0);
  const totalPairs = useRef(EMOJI_SETS[difficulty].length);

  const resetGame = useCallback(() => {
    const currentEmojis = EMOJI_SETS[difficulty];
    totalPairs.current = currentEmojis.length;
    matchedPairs.current = 0;
    setCards(shuffle([...currentEmojis, ...currentEmojis]).map((emoji, index) => ({ id: index, emoji, isFlipped: false, isMatched: false })));
    setFlippedCards([]);
    setIsChecking(false);
  }, [difficulty]);
  
  useEffect(() => {
    resetGame();
  }, [resetGame]);

  useEffect(() => {
    if (flippedCards.length === 2) {
      setIsChecking(true);
      const [firstCardIndex, secondCardIndex] = flippedCards;
      const firstCard = cards.find(c => c.id === firstCardIndex);
      const secondCard = cards.find(c => c.id === secondCardIndex);

      if (firstCard?.emoji === secondCard?.emoji) {
        // Match
        playSound('success');
        onCorrect();
        matchedPairs.current += 1;
        setCards(prevCards => prevCards.map(card => 
          card.id === firstCardIndex || card.id === secondCardIndex ? { ...card, isMatched: true } : card
        ));
        setFlippedCards([]);
        setIsChecking(false);
        if (matchedPairs.current === totalPairs.current) {
            setTimeout(resetGame, 2000); // New game after completion
        }
      } else {
        // No match
        playSound('fail');
        setTimeout(() => {
          setCards(prevCards => prevCards.map(card => 
            card.id === firstCardIndex || card.id === secondCardIndex ? { ...card, isFlipped: false } : card
          ));
          setFlippedCards([]);
          setIsChecking(false);
        }, 1200);
      }
    }
  }, [flippedCards, cards, onCorrect, playSound, resetGame]);

  const handleCardClick = (id: number) => {
    if (isChecking || flippedCards.length >= 2 || flippedCards.includes(id) || cards.find(c => c.id === id)?.isMatched) {
      return;
    }
    playSound('click');
    setFlippedCards(prev => [...prev, id]);
    setCards(prevCards => prevCards.map(card => 
      card.id === id ? { ...card, isFlipped: true } : card
    ));
  };
  
  const gridClass = difficulty === 'expert' ? 'grid-cols-5' : 'grid-cols-4';

  return (
    <div className="flex flex-col items-center gap-6">
        <div className={`grid ${gridClass} gap-4`}>
        {cards.map((card) => (
            <div key={card.id} className="group w-20 h-24 md:w-24 md:h-28 perspective transition-transform active:scale-95" onClick={() => handleCardClick(card.id)}>
                <div className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${card.isFlipped ? 'rotate-y-180' : ''} ${!card.isFlipped && !card.isMatched ? 'group-hover:scale-105' : ''}`}>
                    <div className="absolute w-full h-full backface-hidden bg-blue-500 rounded-lg shadow-md flex items-center justify-center text-4xl text-white font-bold cursor-pointer">?</div>
                    <div className="absolute w-full h-full backface-hidden bg-yellow-200 rounded-lg shadow-md flex items-center justify-center text-5xl rotate-y-180">
                        {card.isMatched ? '✅' : card.emoji}
                    </div>
                </div>
            </div>
        ))}
        </div>
        <button onClick={resetGame} className="bg-green-500 hover:bg-green-600 active:bg-green-700 active:scale-95 transition-all text-white font-bold py-2 px-6 rounded-lg">إعادة اللعبة</button>
    </div>
  );
};

export default MatchingPairsGame;