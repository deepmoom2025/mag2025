import React, { useState, useEffect, useCallback } from 'react';
import { ActivityProps } from '../../types';
import { Difficulty } from './MathActivities';

interface Problem {
  question: string;
  answer: number;
  options: number[];
}

interface AdditionSubtractionProps extends ActivityProps {
    difficulty: Difficulty;
}

const toArabicNumerals = (num: number | string): string => {
  const arabicNumerals = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return String(num).replace(/[0-9]/g, (d) => arabicNumerals[parseInt(d, 10)]);
};

const generateProblem = (difficulty: Difficulty): Problem => {
  let maxNum;
  switch(difficulty) {
    case 'medium': maxNum = 20; break;
    case 'hard': maxNum = 50; break;
    default: maxNum = 10;
  }

  const isAddition = Math.random() > 0.5;
  let num1 = Math.floor(Math.random() * maxNum) + 1;
  let num2 = Math.floor(Math.random() * maxNum) + 1;

  if (!isAddition && num1 < num2) {
    [num1, num2] = [num2, num1]; // Ensure result is not negative
  }

  const question = isAddition ? `${num1} + ${num2}` : `${num1} - ${num2}`;
  const answer = isAddition ? num1 + num2 : num1 - num2;

  const options = new Set<number>([answer]);
  while (options.size < 3) {
    const wrongOption = answer + Math.floor(Math.random() * 5) - 2;
    if (wrongOption >= 0 && wrongOption !== answer) {
      options.add(wrongOption);
    }
  }

  return {
    question,
    answer,
    options: [...options].sort(() => Math.random() - 0.5),
  };
};

const AdditionSubtraction: React.FC<AdditionSubtractionProps> = ({ onCorrect, playSound, difficulty }) => {
  const [problem, setProblem] = useState<Problem>(generateProblem(difficulty));
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);

  const newProblem = useCallback(() => {
    setFeedback(null);
    setProblem(generateProblem(difficulty));
  }, [difficulty]);

  useEffect(() => {
    newProblem();
  }, [newProblem]);


  const handleAnswer = (option: number) => {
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

  return (
    <div className="flex flex-col items-center gap-8">
      <div className={`w-full max-w-md bg-white rounded-2xl shadow-inner p-8 text-center transition-colors ${feedback === 'correct' ? 'bg-green-100' : ''} ${feedback === 'wrong' ? 'bg-red-100' : ''}`}>
        <p className="text-6xl font-bold text-gray-700 tracking-wider">{toArabicNumerals(problem.question)}</p>
      </div>
      <div className="flex gap-4">
        {problem.options.map((option) => (
          <button
            key={option}
            onClick={() => handleAnswer(option)}
            disabled={feedback === 'correct'}
            className="w-24 h-24 bg-purple-500 text-white font-bold text-4xl rounded-2xl transition-all duration-150 border-b-8 border-purple-700 hover:-translate-y-1 active:translate-y-1 active:border-b-4 active:brightness-95 disabled:opacity-50 disabled:transform-none disabled:cursor-not-allowed"
          >
            {toArabicNumerals(option)}
          </button>
        ))}
      </div>
       {feedback === 'wrong' && <p className="text-red-600 font-bold text-2xl">حاول مرة أخرى!</p>}
    </div>
  );
};

export default AdditionSubtraction;