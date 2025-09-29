import React from 'react';
import { Sticker } from '../types';

interface StickerRewardModalProps {
  sticker: Sticker;
}

const StickerRewardModal: React.FC<StickerRewardModalProps> = ({ sticker }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div className="text-center">
        <div className="text-9xl animate-bounce">{sticker.emoji}</div>
        <p className="text-4xl font-black text-white bg-purple-500 px-6 py-2 rounded-full mt-4 shadow-lg animate-pulse">
          ملصق جديد!
        </p>
         <p className="text-2xl font-bold text-white mt-2 drop-shadow-md">
          {sticker.name}
        </p>
      </div>
    </div>
  );
};

export default StickerRewardModal;