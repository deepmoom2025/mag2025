import React from 'react';
import ActivityContainer from '../../components/ActivityContainer';
import { STICKERS } from '../../constants';
import { Sticker } from '../../types';

interface StickerAlbumProps {
  unlockedStickers: string[];
}

const StickerCard: React.FC<{ sticker: Sticker; isUnlocked: boolean }> = ({ sticker, isUnlocked }) => (
  <div 
    className={`w-full aspect-square rounded-2xl shadow-lg flex flex-col items-center justify-center p-2 transition-all duration-300 ${isUnlocked ? 'bg-yellow-100 transform hover:scale-110' : 'bg-gray-200'}`}
  >
    <div className={`text-6xl md:text-7xl transition-filter duration-500 ${!isUnlocked && 'filter grayscale opacity-30'}`}>
        {isUnlocked ? sticker.emoji : '❓'}
    </div>
    <p className={`mt-2 text-center font-semibold ${isUnlocked ? 'text-gray-700' : 'text-gray-400'}`}>
      {isUnlocked ? sticker.name : 'مغلق'}
    </p>
  </div>
);


const StickerAlbum: React.FC<StickerAlbumProps> = ({ unlockedStickers }) => {
    const unlockedCount = unlockedStickers.length;
    const totalCount = STICKERS.length;
  return (
    <ActivityContainer title="">
        <div className="text-center mb-6">
            <h3 className="text-2xl font-bold text-blue-700">لقد جمعت {unlockedCount} من {totalCount} ملصقات!</h3>
            <p className="text-lg text-gray-600">أكمل الأنشطة لجمعها كلها.</p>
        </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
        {STICKERS.map((sticker) => (
          <StickerCard 
            key={sticker.id} 
            sticker={sticker} 
            isUnlocked={unlockedStickers.includes(sticker.id)}
          />
        ))}
      </div>
    </ActivityContainer>
  );
};

export default StickerAlbum;