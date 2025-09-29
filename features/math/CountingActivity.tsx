import React, { useState } from 'react';
import { ActivityProps } from '../../types';
import { NUMBERS_DATA } from '../../constants';

const toArabicNumerals = (num: number | string): string => {
  const arabicNumerals = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return String(num).replace(/[0-9]/g, (d) => arabicNumerals[parseInt(d, 10)]);
};

const CountingActivity: React.FC<Pick<ActivityProps, 'playSound'>> = ({ playSound }) => {
  const [selectedNumber, setSelectedNumber] = useState(NUMBERS_DATA[0]);

  const handleNumberClick = (numData: typeof NUMBERS_DATA[0]) => {
    playSound('click');
    setSelectedNumber(numData);
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(numData.name);
      utterance.lang = 'ar-SA';
      utterance.rate = 0.8;
      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.error("Speech synthesis is not supported.", e);
    }
  };
  
  return (
    <div className="flex flex-col items-center">
      <div className="bg-white p-6 rounded-2xl shadow-inner w-full flex items-center justify-center mb-6 min-h-[150px]">
        <span className="text-5xl md:text-7xl" style={{userSelect: 'none'}}>{selectedNumber.emoji}</span>
      </div>
      <div className="flex flex-wrap justify-center gap-4">
        {NUMBERS_DATA.map((numData) => (
          <button
            key={numData.num}
            onClick={() => handleNumberClick(numData)}
            className={`w-16 h-16 md:w-20 md:h-20 rounded-full text-white font-black text-3xl md:text-4xl shadow-lg transition-transform transform hover:scale-110 active:scale-105 active:brightness-95 ${selectedNumber.num === numData.num ? 'bg-yellow-500 ring-4 ring-white' : 'bg-blue-500'}`}
          >
            {toArabicNumerals(numData.num)}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CountingActivity;