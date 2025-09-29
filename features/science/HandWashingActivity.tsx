import React, { useState } from 'react';
import { ActivityProps } from '../../types';
import { HAND_WASHING_STEPS } from '../../constants';

const HandWashingActivity: React.FC<ActivityProps> = ({ onCorrect, playSound }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  const totalSteps = HAND_WASHING_STEPS.length;
  const stepData = HAND_WASHING_STEPS[currentStep];

  const handleNext = () => {
    playSound('click');
    if (currentStep < totalSteps - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      playSound('success');
      onCorrect();
      setIsCompleted(true);
    }
  };
  
  const handleRestart = () => {
    playSound('click');
    setCurrentStep(0);
    setIsCompleted(false);
  }

  if (isCompleted) {
    return (
        <div className="text-center">
            <p className="text-6xl mb-4">✨</p>
            <h3 className="text-4xl font-bold text-green-600">أحسنت! يداك الآن نظيفتان!</h3>
            <button onClick={handleRestart} className="mt-6 bg-blue-500 text-white font-bold py-3 px-6 rounded-lg text-xl hover:bg-blue-600 active:bg-blue-700 active:scale-95 transition-all">
                تعلم مرة أخرى
            </button>
        </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Progress Bar */}
      <div className="w-full bg-gray-200 rounded-full h-4 shadow-inner">
        <div 
          className="bg-blue-500 h-4 rounded-full transition-all duration-500 progress-bar-animated"
          style={{ width: `${((currentStep + 1) / totalSteps) * 100}%` }}
        ></div>
      </div>

      <div className="w-64 h-64 bg-white rounded-2xl shadow-lg flex items-center justify-center">
        <span className="text-9xl">{stepData.emoji}</span>
      </div>
      
      <p className="text-3xl font-bold text-center text-gray-700">{stepData.text}</p>
      
      <button 
        onClick={handleNext} 
        className="bg-green-500 hover:bg-green-600 text-white font-extrabold text-2xl px-16 py-4 rounded-full shadow-lg transition-transform transform hover:scale-105 active:scale-100 active:brightness-95"
      >
        {currentStep < totalSteps - 1 ? 'التالي' : 'إنهاء'}
      </button>
    </div>
  );
};

export default HandWashingActivity;