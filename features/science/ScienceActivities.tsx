import React, { useState } from 'react';
import { ActivityProps } from '../../types';
import ActivityContainer from '../../components/ActivityContainer';
import LivingNonLiving from './LivingNonLiving';
import HealthActivities from './HealthActivities';
import AnimalSoundsActivity from './AnimalSoundsActivity';

type ScienceActivityView = 'menu' | 'living' | 'health' | 'animalSounds';

const ScienceActivities: React.FC<ActivityProps> = ({ onCorrect, playSound }) => {
  const [view, setView] = useState<ScienceActivityView>('menu');

  const handleSelect = (selectedView: ScienceActivityView) => {
    playSound('click');
    setView(selectedView);
  }

  const renderContent = () => {
    switch (view) {
      case 'living':
        return <LivingNonLiving onCorrect={onCorrect} playSound={playSound} />;
      case 'health':
        return <HealthActivities onCorrect={onCorrect} playSound={playSound} />;
      case 'animalSounds':
        return <AnimalSoundsActivity playSound={playSound} />;
      case 'menu':
      default:
        return (
          <div className="flex flex-col md:flex-row items-center justify-center gap-8">
            <button 
              onClick={() => handleSelect('living')} 
              className="bg-green-500 text-white font-bold text-2xl py-8 px-12 rounded-2xl transition-all duration-150 border-b-8 border-green-700 hover:-translate-y-1 active:translate-y-1 active:border-b-4 active:brightness-95"
            >
              كائنات حية وغير حية
            </button>
            <button 
              onClick={() => handleSelect('health')} 
              className="bg-sky-500 text-white font-bold text-2xl py-8 px-12 rounded-2xl transition-all duration-150 border-b-8 border-sky-700 hover:-translate-y-1 active:translate-y-1 active:border-b-4 active:brightness-95"
            >
              أنشطة الصحة
            </button>
            <button 
              onClick={() => handleSelect('animalSounds')} 
              className="bg-orange-500 text-white font-bold text-2xl py-8 px-12 rounded-2xl transition-all duration-150 border-b-8 border-orange-700 hover:-translate-y-1 active:translate-y-1 active:border-b-4 active:brightness-95"
            >
              أصوات الحيوانات
            </button>
          </div>
        );
    }
  };

  const getTitle = () => {
    switch(view) {
       case 'living': return 'هل هو كائن حي؟';
       case 'health': return 'تعلم عن الصحة';
       case 'animalSounds': return 'ما هو صوت هذا الحيوان؟';
       default: return 'أنشطة العلوم';
    }
 };

  return (
    <ActivityContainer title={getTitle()}>
      {view !== 'menu' && (
        <button onClick={() => handleSelect('menu')} className="bg-gray-400 text-white px-4 py-2 rounded-lg mb-4 hover:bg-gray-500 transition-transform active:scale-95">
          → العودة لقائمة العلوم
        </button>
      )}
      {renderContent()}
    </ActivityContainer>
  );
};

export default ScienceActivities;