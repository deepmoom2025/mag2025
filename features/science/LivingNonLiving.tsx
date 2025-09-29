import React, { useState, useEffect, useCallback, useRef } from 'react';
import { ActivityProps } from '../../types';
import { SCIENCE_ITEMS } from '../../constants';

type ScienceItem = typeof SCIENCE_ITEMS[0];

// Keep track of seen items to avoid immediate repetition
let seenItems: string[] = [];

const LivingNonLiving: React.FC<ActivityProps> = ({ onCorrect, playSound }) => {
  const [currentItem, setCurrentItem] = useState<ScienceItem | null>(null);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);

  const timeoutRef = useRef<number | null>(null);

  const generateNewQuestion = useCallback(() => {
    if (seenItems.length >= SCIENCE_ITEMS.length) {
      seenItems = []; // Reset if all items have been seen
    }
    
    let availableItems = SCIENCE_ITEMS.filter(item => !seenItems.includes(item.name));
    if (availableItems.length === 0) { // Fallback if filter results in empty
        availableItems = SCIENCE_ITEMS;
        seenItems = [];
    }
    
    const newItem = availableItems[Math.floor(Math.random() * availableItems.length)];
    seenItems.push(newItem.name);
    
    setCurrentItem(newItem);
    setFeedback(null);
  }, []);

  useEffect(() => {
    generateNewQuestion();
    // Cleanup timeout on unmount
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [generateNewQuestion]);

  const handleAnswer = (answer: boolean) => {
    if (!currentItem || feedback) return;

    if (answer === currentItem.isLiving) {
      playSound('success');
      setFeedback('correct');
      onCorrect();
      timeoutRef.current = window.setTimeout(generateNewQuestion, 1500);
    } else {
      playSound('fail');
      setFeedback('wrong');
      timeoutRef.current = window.setTimeout(() => setFeedback(null), 1200);
    }
  };
  
  if (!currentItem) {
    return <div className="text-center text-2xl">Loading...</div>;
  }

  return (
    <div className="flex flex-col items-center gap-8">
      <div className={`w-64 h-64 bg-white rounded-2xl shadow-lg flex items-center justify-center transition-all duration-300 ${feedback === 'correct' ? 'border-8 border-green-400 scale-110' : ''} ${feedback === 'wrong' ? 'border-8 border-red-400 animate-shake' : ''}`}>
           <span className="text-9xl">{currentItem.emoji}</span>
      </div>
      <h3 className="text-4xl font-bold">هل هذا كائن حي؟</h3>
      <div className="flex gap-6">
        <button
          onClick={() => handleAnswer(true)}
          disabled={feedback !== null}
          className="bg-green-500 text-white font-bold text-3xl px-12 py-6 rounded-xl transition-all duration-150 border-b-8 border-green-700 hover:-translate-y-1 active:translate-y-1 active:border-b-4 active:brightness-95 disabled:opacity-50 disabled:transform-none disabled:cursor-not-allowed"
        >
          نعم
        </button>
        <button
          onClick={() => handleAnswer(false)}
          disabled={feedback !== null}
          className="bg-red-500 text-white font-bold text-3xl px-12 py-6 rounded-xl transition-all duration-150 border-b-8 border-red-700 hover:-translate-y-1 active:translate-y-1 active:border-b-4 active:brightness-95 disabled:opacity-50 disabled:transform-none disabled:cursor-not-allowed"
        >
          لا
        </button>
      </div>
    </div>
  );
};

export default LivingNonLiving;