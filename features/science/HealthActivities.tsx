import React, { useState } from 'react';
import { ActivityProps } from '../../types';
import HandWashingActivity from './HandWashingActivity';
import HealthyFoodActivity from './HealthyFoodActivity';

type HealthView = 'menu' | 'handWashing' | 'healthyFood';

const HealthActivities: React.FC<ActivityProps> = ({ onCorrect, playSound }) => {
  const [view, setView] = useState<HealthView>('menu');

  const handleSelect = (selectedView: HealthView) => {
    playSound('click');
    setView(selectedView);
  }

  const renderContent = () => {
    switch (view) {
      case 'handWashing':
        return <HandWashingActivity onCorrect={onCorrect} playSound={playSound} />;
      case 'healthyFood':
        return <HealthyFoodActivity onCorrect={onCorrect} playSound={playSound} />;
      case 'menu':
      default:
        return (
          <div className="flex flex-col md:flex-row items-center justify-center gap-8">
            <button 
              onClick={() => handleSelect('handWashing')} 
              className="bg-teal-500 text-white font-bold text-2xl py-8 px-12 rounded-2xl shadow-lg transform hover:scale-105 transition-transform active:scale-100 active:brightness-95"
            >
              🧼 غسل اليدين
            </button>
            <button 
              onClick={() => handleSelect('healthyFood')} 
              className="bg-orange-500 text-white font-bold text-2xl py-8 px-12 rounded-2xl shadow-lg transform hover:scale-105 transition-transform active:scale-100 active:brightness-95"
            >
              🍎 الغذاء الصحي
            </button>
          </div>
        );
    }
  };

  return (
    <div>
      {view !== 'menu' && (
        <button onClick={() => handleSelect('menu')} className="bg-gray-400 text-white px-4 py-2 rounded-lg mb-4 hover:bg-gray-500 transition-transform active:scale-95">
          → العودة
        </button>
      )}
      {renderContent()}
    </div>
  );
};

export default HealthActivities;