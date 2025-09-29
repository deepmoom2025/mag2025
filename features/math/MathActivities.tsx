import React, { useState } from 'react';
import { ActivityProps } from '../../types';
import ActivityContainer from '../../components/ActivityContainer';
import CountingActivity from './CountingActivity';
import ShapeRecognition from './ShapeRecognition';
import AdditionSubtraction from './AdditionSubtraction';
import ComparisonActivity from './ComparisonActivity';
import OrderingActivity from './OrderingActivity';

type MathActivityView = 'menu' | 'counting' | 'shapes' | 'arithmetic' | 'comparison' | 'ordering';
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


const MathActivities: React.FC<ActivityProps> = ({ onCorrect, playSound }) => {
  const [view, setView] = useState<MathActivityView>('menu');
  const [difficulty, setDifficulty] = useState<Difficulty>('easy');


  const handleSelect = (selectedView: MathActivityView) => {
    playSound('click');
    setView(selectedView);
  }

  const renderContent = () => {
    switch (view) {
      case 'counting':
        return <CountingActivity playSound={playSound} />;
      case 'shapes':
        return <ShapeRecognition onCorrect={onCorrect} playSound={playSound} />;
      case 'arithmetic':
        return <AdditionSubtraction onCorrect={onCorrect} playSound={playSound} difficulty={difficulty} />;
      case 'comparison':
        return <ComparisonActivity onCorrect={onCorrect} playSound={playSound} difficulty={difficulty} />;
      case 'ordering':
        return <OrderingActivity onCorrect={onCorrect} playSound={playSound} difficulty={difficulty} />;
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
            <div className="grid grid-cols-1 md:grid-cols-2 items-center justify-center gap-6">
                <button
                onClick={() => handleSelect('counting')}
                className="bg-blue-500 text-white font-bold text-2xl py-8 px-12 rounded-2xl transition-all duration-150 border-b-8 border-blue-700 hover:-translate-y-1 active:translate-y-1 active:border-b-4 active:brightness-95"
                >
                العد
                </button>
                <button
                onClick={() => handleSelect('shapes')}
                className="bg-green-500 text-white font-bold text-2xl py-8 px-12 rounded-2xl transition-all duration-150 border-b-8 border-green-700 hover:-translate-y-1 active:translate-y-1 active:border-b-4 active:brightness-95"
                >
                الأشكال
                </button>
                <button
                onClick={() => handleSelect('arithmetic')}
                className="bg-red-500 text-white font-bold text-2xl py-8 px-12 rounded-2xl transition-all duration-150 border-b-8 border-red-700 hover:-translate-y-1 active:translate-y-1 active:border-b-4 active:brightness-95"
                >
                الجمع والطرح
                </button>
                <button
                onClick={() => handleSelect('comparison')}
                className="bg-yellow-500 text-white font-bold text-2xl py-8 px-12 rounded-2xl transition-all duration-150 border-b-8 border-yellow-700 hover:-translate-y-1 active:translate-y-1 active:border-b-4 active:brightness-95"
                >
                المقارنة (&lt; = &gt;)
                </button>
                <button
                onClick={() => handleSelect('ordering')}
                className="bg-teal-500 text-white font-bold text-2xl py-8 px-12 rounded-2xl transition-all duration-150 border-b-8 border-teal-700 hover:-translate-y-1 active:translate-y-1 active:border-b-4 active:brightness-95 md:col-span-2"
                >
                ترتيب الأعداد
                </button>
            </div>
          </div>
        );
    }
  };
  
  const getTitle = () => {
     switch(view) {
        case 'counting': return 'هيا نعد!';
        case 'shapes': return 'تعرف على الأشكال';
        case 'arithmetic': return 'الجمع والطرح';
        case 'comparison': return 'أكبر، أصغر، أم يساوي؟';
        case 'ordering': return 'رتب الأعداد من الأصغر للأكبر';
        default: return 'أنشطة الرياضيات';
     }
  };

  return (
    <ActivityContainer title={getTitle()}>
       {view !== 'menu' && (
        <button onClick={() => handleSelect('menu')} className="bg-gray-400 text-white px-4 py-2 rounded-lg mb-4 hover:bg-gray-500 transition-transform active:scale-95">
          → العودة لقائمة الرياضيات
        </button>
      )}
      {renderContent()}
    </ActivityContainer>
  );
};

export default MathActivities;