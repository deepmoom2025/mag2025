import React, { useState } from 'react';
import ActivityContainer from '../../components/ActivityContainer';
import ColoringBook from './ColoringBook';
import FreeDrawing from './FreeDrawing';
import MyLittleWorld from './MyLittleWorld';
import SculptureCreator from './SculptureCreator';

type ArtActivityView = 'menu' | 'coloring' | 'drawing' | 'worldBuilder' | 'sculpture';

interface ArtActivitiesProps {
    playSound: (type: 'success' | 'click' | 'fail') => void;
}

const ArtActivities: React.FC<ArtActivitiesProps> = ({ playSound }) => {
  const [view, setView] = useState<ArtActivityView>('menu');

  const handleSelect = (selectedView: ArtActivityView) => {
    playSound('click');
    setView(selectedView);
  }

  const renderContent = () => {
    switch (view) {
      case 'coloring':
        return <ColoringBook playSound={playSound} />;
      case 'drawing':
        return <FreeDrawing playSound={playSound} />;
      case 'worldBuilder':
        return <MyLittleWorld playSound={playSound} />;
      case 'sculpture':
        return <SculptureCreator playSound={playSound} />;
      case 'menu':
      default:
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 items-center justify-center gap-8">
            <button
              onClick={() => handleSelect('coloring')}
              className="bg-purple-500 text-white font-bold text-2xl py-8 px-12 rounded-2xl transition-all duration-150 border-b-8 border-purple-700 hover:-translate-y-1 active:translate-y-1 active:border-b-4 active:brightness-95"
            >
              🎨 كتاب التلوين
            </button>
            <button
              onClick={() => handleSelect('drawing')}
              className="bg-pink-500 text-white font-bold text-2xl py-8 px-12 rounded-2xl transition-all duration-150 border-b-8 border-pink-700 hover:-translate-y-1 active:translate-y-1 active:border-b-4 active:brightness-95"
            >
              ✏️ الرسم الحر
            </button>
            <button
              onClick={() => handleSelect('worldBuilder')}
              className="bg-green-500 text-white font-bold text-2xl py-8 px-12 rounded-2xl transition-all duration-150 border-b-8 border-green-700 hover:-translate-y-1 active:translate-y-1 active:border-b-4 active:brightness-95"
            >
              🏞️ عالمي الصغير
            </button>
            <button
              onClick={() => handleSelect('sculpture')}
              className="bg-orange-500 text-white font-bold text-2xl py-8 px-12 rounded-2xl transition-all duration-150 border-b-8 border-orange-700 hover:-translate-y-1 active:translate-y-1 active:border-b-4 active:brightness-95"
            >
              🧱 صانع الأشكال
            </button>
          </div>
        );
    }
  };
  
  const getTitle = () => {
     switch(view) {
        case 'coloring': return 'كتاب التلوين';
        case 'drawing': return 'الرسم الحر';
        case 'worldBuilder': return 'عالمي الصغير';
        case 'sculpture': return 'صانع الأشكال';
        default: return 'أنشطة الفنون';
     }
  };

  return (
    <ActivityContainer title={getTitle()}>
      {view !== 'menu' && (
        <button onClick={() => handleSelect('menu')} className="bg-gray-400 text-white px-4 py-2 rounded-lg mb-4 hover:bg-gray-500 transition-transform active:scale-95">
          → العودة لقائمة الفنون
        </button>
      )}
      {renderContent()}
    </ActivityContainer>
  );
};

export default ArtActivities;