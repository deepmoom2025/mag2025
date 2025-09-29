import React, { useState, useEffect, useCallback } from 'react';
import { ActivityProps } from '../../types';
import { Difficulty } from './MathActivities';

const toArabicNumerals = (num: number | string): string => {
  const arabicNumerals = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return String(num).replace(/[0-9]/g, (d) => arabicNumerals[parseInt(d, 10)]);
};

const shuffleArray = <T,>(array: T[]): T[] => {
  return [...array].sort(() => Math.random() - 0.5);
};

interface Problem {
  numbers: number[];
  sorted: number[];
}

const generateProblem = (difficulty: Difficulty): Problem => {
  let maxNum;
  let count = 3; // Number of items to sort
  switch(difficulty) {
    case 'medium': maxNum = 25; count = 4; break;
    case 'hard': maxNum = 100; count = 5; break;
    default: maxNum = 10;
  }
  
  const numberSet = new Set<number>();
  while (numberSet.size < count) {
    numberSet.add(Math.floor(Math.random() * maxNum) + 1);
  }

  const numbers = Array.from(numberSet);
  const sorted = [...numbers].sort((a, b) => a - b);
  const shuffled = shuffleArray(numbers);

  // Ensure shuffled is different from sorted for non-trivial cases
  if (JSON.stringify(shuffled) === JSON.stringify(sorted) && shuffled.length > 1) {
    return generateProblem(difficulty);
  }

  return { numbers: shuffled, sorted };
};


const OrderingActivity: React.FC<ActivityProps & { difficulty: Difficulty }> = ({ onCorrect, playSound, difficulty }) => {
  const [problem, setProblem] = useState<Problem>(generateProblem(difficulty));
  const [playerOrder, setPlayerOrder] = useState<number[]>([]);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);

  const newProblem = useCallback(() => {
    setFeedback(null);
    setPlayerOrder([]);
    setProblem(generateProblem(difficulty));
  }, [difficulty]);

  useEffect(() => {
    newProblem();
  }, [newProblem]);

  const handleNumberClick = (clickedNumber: number) => {
    if (feedback === 'correct' || playerOrder.includes(clickedNumber)) return;

    const nextCorrectNumber = problem.sorted[playerOrder.length];

    if (clickedNumber === nextCorrectNumber) {
      playSound('click');
      const newPlayerOrder = [...playerOrder, clickedNumber];
      setPlayerOrder(newPlayerOrder);

      if (newPlayerOrder.length === problem.sorted.length) {
        playSound('success');
        setFeedback('correct');
        onCorrect();
        setTimeout(newProblem, 2000);
      }
    } else {
      playSound('fail');
      setFeedback('wrong');
      setTimeout(() => {
        setFeedback(null);
        setPlayerOrder([]); // Reset on wrong answer
      }, 1000);
    }
  };

  return (
    <div className="flex flex-col items-center gap-6">
      <h3 className="text-2xl md:text-3xl font-bold text-center text-gray-700">رتب الأعداد من الأصغر إلى الأكبر</h3>
      
      {/* Target area for sorted numbers */}
      <div className="w-full flex flex-wrap justify-center gap-4 p-4 bg-gray-200 rounded-lg min-h-[100px] shadow-inner">
        {playerOrder.map((num, index) => (
          <div key={index} className="w-20 h-20 bg-green-200 text-green-800 font-bold text-4xl rounded-lg shadow-md flex items-center justify-center animate-popup">
            {toArabicNumerals(num)}
          </div>
        ))}
        {Array.from({ length: problem.numbers.length - playerOrder.length }).map((_, index) => (
          <div key={index} className="w-20 h-20 bg-gray-300 rounded-lg flex items-center justify-center"></div>
        ))}
      </div>

      {/* Selectable numbers */}
      <div className="flex flex-wrap justify-center gap-4 mt-4">
        {problem.numbers.map((num) => {
          const isSelected = playerOrder.includes(num);
          const isWrongAttempt = feedback === 'wrong';
          
          return (
            <button
              key={num}
              onClick={() => handleNumberClick(num)}
              disabled={isSelected || feedback === 'correct'}
              className={`w-24 h-24 bg-purple-500 text-white font-bold text-5xl rounded-2xl transition-all duration-150 border-b-8 border-purple-700 hover:-translate-y-1 active:translate-y-1 active:border-b-4 active:brightness-95 disabled:opacity-30 disabled:transform-none disabled:cursor-not-allowed ${isWrongAttempt ? 'animate-shake' : ''}`}
            >
              {toArabicNumerals(num)}
            </button>
          );
        })}
      </div>
       
       {feedback === 'wrong' && <p className="text-red-600 font-bold text-2xl">حاول مرة أخرى!</p>}
       {feedback === 'correct' && <p className="text-green-600 font-bold text-2xl animate-bounce">أحسنت!</p>}
    </div>
  );
};

export default OrderingActivity;