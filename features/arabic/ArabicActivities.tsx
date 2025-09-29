import React, { useState } from 'react';
import { ActivityProps } from '../../types';
import ActivityContainer from '../../components/ActivityContainer';
import AlphabetDisplay from './AlphabetDisplay';
import WordFormation from './WordFormation';

type ArabicActivityView = 'menu' | 'alphabet' | 'words';
export type Difficulty = 'easy' | 'medium' | 'hard';

const DifficultyButton: React.FC<{
  level: Difficulty,
  current: Difficulty,
  onClick: (level: Difficulty) => void,
  children: React.ReactNode
}> = ({ level, current, onClick, children }) => (
  <button
    onClick={() => onClick(level)}
    className={`px-4 py-2 rounded-lg font-bold transition-all ${
      current === level
        ? 'bg-blue-600 text-white scale-110 shadow-md'
        : 'bg-white hover:bg-blue-100 text-gray-700 active:scale-95 active:bg-blue-200'
    }`}
  >
    {children}
  </button>
);

const ArabicActivities: React.FC<ActivityProps> = ({ onCorrect, playSound }) => {
  const [view, setView] = useState<ArabicActivityView>('menu');
  const [difficulty, setDifficulty] = useState<Difficulty>('easy');

  const handleSelect = (selectedView: ArabicActivityView) => {
    playSound('click');
    setView(selectedView);
  }

  const renderContent = () => {
    switch (view) {
      case 'alphabet':
        return <AlphabetDisplay playSound={playSound} />;
      case 'words':
        return <WordFormation onCorrect={onCorrect} playSound={playSound} difficulty={difficulty} />;
      case 'menu':
      default:
        return (
          <div className="flex flex-col items-center justify-center gap-8">
            <div className="flex items-center gap-4 bg-white/50 p-3 rounded-2xl shadow-inner">
                <h3 className="text-xl font-bold text-gray-700">اختر المستوى:</h3>
                <DifficultyButton level="easy" current={difficulty} onClick={setDifficulty}>سهل</DifficultyButton>
                <DifficultyButton level="medium" current={difficulty} onClick={setDifficulty}>متوسط</DifficultyButton>
                <DifficultyButton level="hard" current={difficulty} onClick={setDifficulty}>صعب</DifficultyButton>
            </div>
            <div className="flex flex-col md:flex-row items-center justify-center gap-8">
                <button
                onClick={() => handleSelect('alphabet')}
                className="bg-red-500 text-white font-bold text-2xl py-8 px-12 rounded-2xl transition-all duration-150 border-b-8 border-red-700 hover:-translate-y-1 active:translate-y-1 active:border-b-4 active:brightness-95"
                >
                تعلم الحروف
                </button>
                <button
                onClick={() => handleSelect('words')}
                className="bg-orange-500 text-white font-bold text-2xl py-8 px-12 rounded-2xl transition-all duration-150 border-b-8 border-orange-700 hover:-translate-y-1 active:translate-y-1 active:border-b-4 active:brightness-95"
                >
                تكوين الكلمات
                </button>
            </div>
          </div>
        );
    }
  };
  
  const getTitle = () => {
     switch(view) {
        case 'alphabet': return 'الحروف الأبجدية';
        case 'words': return 'لعبة تكوين الكلمات';
        default: return 'أنشطة اللغة العربية';
     }
  };

  return (
    <ActivityContainer title={getTitle()}>
      {view !== 'menu' && (
        <button onClick={() => handleSelect('menu')} className="bg-gray-400 text-white px-4 py-2 rounded-lg mb-4 hover:bg-gray-500 transition-transform active:scale-95">
          → العودة لقائمة اللغة العربية
        </button>
      )}
      {renderContent()}
    </ActivityContainer>
  );
};

export default ArabicActivities;