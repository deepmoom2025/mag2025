import React, { useState, useEffect, useCallback } from 'react';
import { ActivityProps } from '../../types';
import { HEALTHY_FOOD_ITEMS } from '../../constants';

type FoodItem = typeof HEALTHY_FOOD_ITEMS[0];

const shuffleArray = <T,>(array: T[]): T[] => {
  return [...array].sort(() => Math.random() - 0.5);
};

const HealthyFoodActivity: React.FC<ActivityProps> = ({ onCorrect, playSound }) => {
  const [foodQueue, setFoodQueue] = useState<FoodItem[]>([]);
  const [currentItem, setCurrentItem] = useState<FoodItem | null>(null);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);

  const generateNewQuestion = useCallback(() => {
    setFoodQueue(prevQueue => {
        if (prevQueue.length <= 1) {
            const newShuffledItems = shuffleArray(HEALTHY_FOOD_ITEMS);
            setCurrentItem(newShuffledItems[0]);
            return newShuffledItems.slice(1);
        } else {
            setCurrentItem(prevQueue[0]);
            return prevQueue.slice(1);
        }
    });
    setFeedback(null);
  }, []);

  useEffect(() => {
    generateNewQuestion();
  }, [generateNewQuestion]);
  
  const handleAnswer = (answer: boolean) => {
    if (!currentItem || feedback) return;

    if (answer === currentItem.isHealthy) {
        playSound('success');
        setFeedback('correct');
        onCorrect();
        setTimeout(generateNewQuestion, 1200);
    } else {
        playSound('fail');
        setFeedback('wrong');
        setTimeout(() => setFeedback(null), 1000);
    }
  };

  if (!currentItem) {
    return <div className="text-center text-2xl">تحميل...</div>;
  }
  
  const getBorderStyle = () => {
    if (feedback === 'correct') return 'border-8 border-green-400 scale-105';
    if (feedback === 'wrong') return 'border-8 border-red-400 animate-shake';
    return 'border-transparent';
  };

  return (
    <div className="flex flex-col items-center gap-8">
        <h2 className="text-3xl font-bold text-center">هل هذا الطعام صحي أم غير صحي؟</h2>
        <div className={`w-48 h-48 bg-white rounded-full shadow-lg flex items-center justify-center transition-all duration-300 ${getBorderStyle()}`}>
            <span className="text-8xl">{currentItem.emoji}</span>
        </div>
        
        <div className="flex flex-col md:flex-row gap-6">
            <button
                onClick={() => handleAnswer(true)}
                disabled={feedback !== null}
                className="bg-green-500 text-white font-bold text-3xl px-10 py-5 rounded-xl transition-all duration-150 border-b-8 border-green-700 hover:-translate-y-1 active:translate-y-1 active:border-b-4 active:brightness-95 disabled:opacity-50 disabled:transform-none disabled:cursor-not-allowed flex items-center gap-4"
            >
                <span>👍</span>
                <span>صحي</span>
            </button>
            <button
                onClick={() => handleAnswer(false)}
                disabled={feedback !== null}
                className="bg-red-500 text-white font-bold text-3xl px-10 py-5 rounded-xl transition-all duration-150 border-b-8 border-red-700 hover:-translate-y-1 active:translate-y-1 active:border-b-4 active:brightness-95 disabled:opacity-50 disabled:transform-none disabled:cursor-not-allowed flex items-center gap-4"
            >
                 <span>👎</span>
                 <span>غير صحي</span>
            </button>
        </div>
    </div>
  );
};

export default HealthyFoodActivity;