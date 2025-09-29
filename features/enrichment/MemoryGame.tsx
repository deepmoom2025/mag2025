import React, { useState } from 'react';
import { ActivityProps } from '../../types';
import ActivityContainer from '../../components/ActivityContainer';
import MatchingPairsGame from './MatchingPairsGame';
import PatternGame from './PatternGame';
import WhatsMissingGame from './WhatsMissingGame';

type EnrichmentView = 'menu' | 'matching' | 'pattern' | 'whatsMissing';
export type Difficulty = 'easy' | 'medium' | 'hard' | 'expert';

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

const MemoryGame: React.FC<ActivityProps> = ({ onCorrect, playSound }) => {
  const [view, setView] = useState<EnrichmentView>('menu');
  const [difficulty, setDifficulty] = useState<Difficulty>('easy');

  const handleSelect = (selectedView: EnrichmentView) => {
    playSound('click');
    setView(selectedView);
  }

  const renderContent = () => {
    switch (view) {
      case 'matching':
        return <MatchingPairsGame onCorrect={onCorrect} playSound={playSound} difficulty={difficulty} />;
      case 'pattern':
        return <PatternGame onCorrect={onCorrect} playSound={playSound} difficulty={difficulty} />;
      case 'whatsMissing':
        return <WhatsMissingGame onCorrect={onCorrect} playSound={playSound} difficulty={difficulty} />;
      case 'menu':
      default:
        return (
          <div className="flex flex-col items-center justify-center gap-8">
            <div className="flex flex-wrap items-center justify-center gap-4 bg-white/50 p-3 rounded-2xl shadow-inner">
                <h3 className="text-xl font-bold text-gray-700">اختر المستوى:</h3>
                <DifficultyButton level="easy" current={difficulty} onClick={setDifficulty}>سهل</DifficultyButton>
                <DifficultyButton level="medium" current={difficulty} onClick={setDifficulty}>متوسط</DifficultyButton>
                <DifficultyButton level="hard" current={difficulty} onClick={setDifficulty}>صعب</DifficultyButton>
                <DifficultyButton level="expert" current={difficulty} onClick={setDifficulty}>خبير</DifficultyButton>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 items-center justify-center gap-8">
                <button 
                onClick={() => handleSelect('matching')} 
                className="bg-yellow-500 text-white font-bold text-2xl py-8 px-12 rounded-2xl transition-all duration-150 border-b-8 border-yellow-700 hover:-translate-y-1 active:translate-y-1 active:border-b-4 active:brightness-95"
                >
                تطابق الصور
                </button>
                <button 
                onClick={() => handleSelect('pattern')} 
                className="bg-pink-500 text-white font-bold text-2xl py-8 px-12 rounded-2xl transition-all duration-150 border-b-8 border-pink-700 hover:-translate-y-1 active:translate-y-1 active:border-b-4 active:brightness-95"
                >
                تتبع النمط
                </button>
                <button 
                  onClick={() => handleSelect('whatsMissing')} 
                  className="bg-teal-500 text-white font-bold text-2xl py-8 px-12 rounded-2xl transition-all duration-150 border-b-8 border-teal-700 hover:-translate-y-1 active:translate-y-1 active:border-b-4 active:brightness-95"
                >
                  الشيء المفقود
                </button>
            </div>
          </div>
        );
    }
  };

  const getTitle = () => {
    switch(view) {
        case 'matching': return 'لعبة تطابق الصور';
        case 'pattern': return 'لعبة تتبع النمط';
        case 'whatsMissing': return 'ما هو الشيء المفقود؟';
        default: return 'ألعاب الذاكرة';
    }
  };

  return (
    <ActivityContainer title={getTitle()}>
      {view !== 'menu' && (
        <button onClick={() => handleSelect('menu')} className="bg-gray-400 text-white px-4 py-2 rounded-lg mb-4 hover:bg-gray-500 transition-transform active:scale-95">
          → العودة
        </button>
      )}
      {renderContent()}
    </ActivityContainer>
  );
};

export default MemoryGame;