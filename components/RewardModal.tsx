
import React from 'react';

const RewardModal: React.FC = () => {
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div className="text-center">
        <div className="text-8xl animate-bounce">⭐</div>
        <p className="text-4xl font-black text-white bg-green-500 px-6 py-2 rounded-full mt-4 shadow-lg animate-pulse">
          أحسنت!
        </p>
      </div>
    </div>
  );
};

export default RewardModal;
