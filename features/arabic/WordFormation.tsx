import React, { useState, useEffect, useCallback } from 'react';
import { ActivityProps } from '../../types';
import { Difficulty } from './ArabicActivities';

const WORDS_BY_DIFFICULTY = {
  easy: [
    { word: 'أسد', image: '🦁' },
    { word: 'قط', image: '🐈' },
    { word: 'شمس', image: '☀️' },
    { word: 'قمر', image: '🌙' },
    { word: 'بيت', image: '🏠' },
  ],
  medium: [
    { word: 'سمكة', image: '🐟' },
    { word: 'مفتاح', image: '🔑' },
    { word: 'هاتف', image: '📱' },
    { word: 'كرسي', image: '🪑' },
    { word: 'كتاب', image: '📖' },
  ],
  hard: [
    { word: 'سيارة', image: '🚗' },
    { word: 'طائرة', image: '✈️' },
    { word: 'دراجة', image: '🚲' },
    { word: 'مستشفى', image: '🏥' },
    { word: 'برتقال', image: '🍊' },
  ]
};


const shuffleArray = <T,>(array: T[]): T[] => {
  return [...array].sort(() => Math.random() - 0.5);
};

interface WordFormationProps extends ActivityProps {
    difficulty: Difficulty;
}

const WordFormation: React.FC<WordFormationProps> = ({ onCorrect, playSound, difficulty }) => {
  const [currentWord, setCurrentWord] = useState(WORDS_BY_DIFFICULTY[difficulty][0]);
  const [shuffledLetters, setShuffledLetters] = useState<string[]>([]);
  const [formedWord, setFormedWord] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);

  const setupNewWord = useCallback(() => {
    const wordList = WORDS_BY_DIFFICULTY[difficulty];
    const newWord = wordList[Math.floor(Math.random() * wordList.length)];
    setCurrentWord(newWord);
    setShuffledLetters(shuffleArray(newWord.word.split('')));
    setFormedWord([]);
    setFeedback(null);
  }, [difficulty]);

  useEffect(() => {
    setupNewWord();
  }, [setupNewWord]);

  useEffect(() => {
    if (formedWord.length > 0 && formedWord.join('') === currentWord.word) {
      playSound('success');
      setFeedback('correct');
      onCorrect();
      setTimeout(setupNewWord, 1500);
    }
  }, [formedWord, currentWord, onCorrect, playSound, setupNewWord]);

  const handleLetterClick = (letter: string, index: number) => {
    playSound('click');
    setFormedWord(prev => [...prev, letter]);
    setShuffledLetters(prev => prev.filter((_, i) => i !== index));
  };

  const handleReset = () => {
    playSound('click');
    setFormedWord([]);
    setShuffledLetters(shuffleArray(currentWord.word.split('')));
  }

  return (
    <div className="flex flex-col items-center gap-6">
      <div className={`w-48 h-48 bg-white rounded-2xl shadow-lg flex items-center justify-center ${feedback === 'correct' ? 'animate-bounce' : ''}`}>
        <span className="text-8xl">{currentWord.image}</span>
      </div>

      <div className="w-full h-24 bg-gray-200 rounded-lg flex items-center justify-center gap-4 text-5xl font-bold tracking-[.5em] text-center" dir="rtl">
        {formedWord.join('')}
      </div>

      <div className="flex items-center gap-4 flex-wrap justify-center">
        {shuffledLetters.map((letter, index) => (
          <button
            key={index}
            onClick={() => handleLetterClick(letter, index)}
            className="w-20 h-20 bg-blue-500 text-white font-bold text-4xl rounded-lg shadow-md hover:bg-blue-600 transition-transform transform hover:scale-110 active:scale-105 active:bg-blue-700"
          >
            {letter}
          </button>
        ))}
        {shuffledLetters.length === 0 && feedback !== 'correct' && <p className="text-red-500 font-bold">حاول مرة أخرى!</p>}
      </div>
      
      <button onClick={handleReset} className="bg-yellow-500 text-white font-semibold px-6 py-2 rounded-lg transition-all hover:bg-yellow-600 active:bg-yellow-700 active:scale-95">إعادة</button>
    </div>
  );
};

export default WordFormation;