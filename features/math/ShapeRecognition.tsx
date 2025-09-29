import React, { useState, useEffect, useCallback, useRef } from 'react';
import { ActivityProps, Shape } from '../../types';
import { CircleIcon, SquareIcon, TriangleIcon, RectangleIcon, StarIcon, HeartIcon, OvalIcon } from '../../components/Icons';

const SHAPES: Shape[] = [
  { name: 'دائرة', component: CircleIcon, color: 'text-red-500' },
  { name: 'مربع', component: SquareIcon, color: 'text-blue-500' },
  { name: 'مثلث', component: TriangleIcon, color: 'text-green-500' },
  { name: 'مستطيل', component: RectangleIcon, color: 'text-yellow-500' },
  { name: 'نجمة', component: StarIcon, color: 'text-pink-500' },
  { name: 'قلب', component: HeartIcon, color: 'text-rose-500' },
  { name: 'شكل بيضاوي', component: OvalIcon, color: 'text-indigo-500' },
];

const shuffleArray = <T,>(array: T[]): T[] => {
  return [...array].sort(() => Math.random() - 0.5);
};

const speakText = (text: string) => {
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ar-SA';
    utterance.rate = 0.8;
    window.speechSynthesis.speak(utterance);
  } catch (e) {
    console.error("Speech synthesis not supported", e);
  }
};

const ShapeRecognition: React.FC<ActivityProps> = ({ onCorrect, playSound }) => {
  const [currentShape, setCurrentShape] = useState<Shape>(SHAPES[0]);
  const [options, setOptions] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const timeoutsRef = useRef<Set<number>>(new Set());

  // Helper to create timeouts and track their IDs
  const setSafeTimeout = useCallback((callback: () => void, delay: number) => {
    const id = window.setTimeout(() => {
      timeoutsRef.current.delete(id);
      callback();
    }, delay);
    timeoutsRef.current.add(id);
  }, []);

  // Cleanup all timeouts on component unmount
  useEffect(() => {
    const timeoutIds = timeoutsRef.current;
    return () => {
      timeoutIds.forEach(clearTimeout);
    };
  }, []);

  const generateNewQuestion = useCallback(() => {
    const newShape = SHAPES[Math.floor(Math.random() * SHAPES.length)];
    setCurrentShape(newShape);
    
    const otherOptions = SHAPES.filter(s => s.name !== newShape.name).map(s => s.name);
    const shuffledOptions = shuffleArray([newShape.name, ...shuffleArray(otherOptions).slice(0, 2)]);
    setOptions(shuffledOptions);
    setFeedback(null);
    setSafeTimeout(() => speakText('ما هو هذا الشكل؟'), 300);
  }, [setSafeTimeout]);

  useEffect(() => {
    generateNewQuestion();
  }, [generateNewQuestion]);

  const handleAnswer = (option: string) => {
    if (option === currentShape.name) {
      playSound('success');
      setFeedback('correct');
      onCorrect();
      speakText(`صحيح! ${currentShape.name}`);
      setSafeTimeout(generateNewQuestion, 1500);
    } else {
      playSound('fail');
      setFeedback('wrong');
      speakText('حاول مرة أخرى');
      setSafeTimeout(() => setFeedback(null), 1000);
    }
  };

  const ShapeComponent = currentShape.component;

  return (
    <div className="flex flex-col items-center gap-8">
      <div className={`w-48 h-48 md:w-64 md:h-64 flex items-center justify-center transition-transform transform ${feedback === 'correct' ? 'animate-bounce animate-glow' : ''}`}>
        <ShapeComponent className={`${currentShape.color} w-full h-full`} />
      </div>
      <div className="flex gap-4">
        {options.map((option) => (
          <button
            key={option}
            onClick={() => handleAnswer(option)}
            disabled={feedback === 'correct'}
            className="bg-purple-500 text-white font-bold text-2xl px-8 py-4 rounded-xl transition-all duration-150 border-b-8 border-purple-700 hover:-translate-y-1 active:translate-y-1 active:border-b-4 active:brightness-95 disabled:opacity-50 disabled:transform-none disabled:cursor-not-allowed"
          >
            {option}
          </button>
        ))}
      </div>
       {feedback === 'wrong' && <p className="text-red-600 font-bold text-2xl">حاول مرة أخرى!</p>}
    </div>
  );
};

export default ShapeRecognition;