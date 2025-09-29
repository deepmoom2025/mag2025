import React, { useState, useCallback, useEffect } from 'react';
import { ActivityProps } from '../../types';
import { Difficulty } from './MathActivities';

interface Problem {
  num1: number;
  num2: number;
  answer: '>' | '<' | '=';
  emoji: string;
}

interface ComparisonActivityProps extends ActivityProps {
    difficulty: Difficulty;
}

const toArabicNumerals = (num: number | string): string => {
  const arabicNumerals = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return String(num).replace(/[0-9]/g, (d) => arabicNumerals[parseInt(d, 10)]);
};

const EMOJIS = ['🍎', '🍊', '🍋', '🍓', '🍌', '🥝', '🍇', '🥥', '🍒', '🍍'];

const generateProblem = (difficulty: Difficulty): Problem => {
  let maxNum;
  switch(difficulty) {
    case 'medium': maxNum = 25; break;
    case 'hard': maxNum = 100; break;
    default: maxNum = 10;
  }
  
  const num1 = Math.floor(Math.random() * maxNum) + 1;
  let num2 = Math.floor(Math.random() * maxNum) + 1;

  // Make sure there's a good chance of getting an '=' problem
  if (Math.random() < 0.2) {
    num2 = num1;
  }

  let answer: '>' | '<' | '=';
  if (num1 > num2) {
    answer = '>';
  } else if (num1 < num2) {
    answer = '<';
  } else {
    answer = '=';
  }
  
  const emoji = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];

  return { num1, num2, answer, emoji };
};

const ComparisonActivity: React.FC<ComparisonActivityProps> = ({ onCorrect, playSound, difficulty }) => {
  const [problem, setProblem] = useState<Problem>(generateProblem(difficulty));
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);

  const newProblem = useCallback(() => {
    setFeedback(null);
    setProblem(generateProblem(difficulty));
  }, [difficulty]);

  useEffect(() => {
    newProblem();
  }, [newProblem]);


  const handleAnswer = (option: '>' | '<' | '=') => {
    if (feedback) return; // Prevent multiple clicks

    if (option === problem.answer) {
      playSound('success');
      setFeedback('correct');
      onCorrect();
      setTimeout(newProblem, 1500);
    } else {
      playSound('fail');
      setFeedback('wrong');
      setTimeout(() => setFeedback(null), 1000);
    }
  };

  const renderEmojis = (count: number, emoji: string) => {
    const displayCount = Math.min(count, 10); // Display max 10 emojis for UI reasons
    return (
      <div className="flex flex-wrap justify-center items-center p-2 min-h-[100px]">
         {Array.from({ length: displayCount }, (_, i) => (
            <span key={i} className="text-3xl md:text-4xl">{emoji}</span>
        ))}
        {count > 10 && <span className="text-2xl font-bold text-gray-500">...</span>}
      </div>
    );
  }

  const getBorderStyle = () => {
    if (feedback === 'correct') return 'border-green-400';
    if (feedback === 'wrong') return 'border-red-400 animate-shake';
    return 'border-gray-200';
  };
  
  return (
    <div className="flex flex-col items-center gap-6">
      <h3 className="text-2xl md:text-3xl font-bold text-center text-gray-700">اختر العلامة الصحيحة</h3>
      <div className="flex justify-center items-center gap-4 w-full">
        <div className={`w-1/3 h-48 bg-white rounded-2xl shadow-lg flex flex-col justify-center items-center p-2 border-8 transition-all ${getBorderStyle()}`}>
            <span className="text-5xl font-black">{toArabicNumerals(problem.num1)}</span>
            {difficulty === 'easy' && renderEmojis(problem.num1, problem.emoji)}
        </div>
        
        <div className="w-1/4 h-24 bg-gray-200 rounded-lg flex items-center justify-center text-6xl font-bold">
            ?
        </div>

        <div className={`w-1/3 h-48 bg-white rounded-2xl shadow-lg flex flex-col justify-center items-center p-2 border-8 transition-all ${getBorderStyle()}`}>
            <span className="text-5xl font-black">{toArabicNumerals(problem.num2)}</span>
            {difficulty === 'easy' && renderEmojis(problem.num2, problem.emoji)}
        </div>
      </div>

      <div className="flex gap-4 mt-4">
        {(['>', '<', '='] as const).map((operator) => (
          <button
            key={operator}
            onClick={() => handleAnswer(operator)}
            disabled={feedback === 'correct'}
            className="w-24 h-24 bg-purple-500 text-white font-bold text-6xl rounded-2xl transition-all duration-150 border-b-8 border-purple-700 hover:-translate-y-1 active:translate-y-1 active:border-b-4 active:brightness-95 disabled:opacity-50 disabled:transform-none disabled:cursor-not-allowed"
          >
            {operator}
          </button>
        ))}
      </div>
       {feedback === 'wrong' && <p className="text-red-600 font-bold text-2xl">حاول مرة أخرى!</p>}
    </div>
  );
};

export default ComparisonActivity;