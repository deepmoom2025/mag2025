import React from 'react';

const ChallengeRewardModal: React.FC = () => {
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/50">
      <div className="text-center bg-gradient-to-br from-purple-500 to-indigo-600 p-8 rounded-3xl shadow-2xl border-4 border-yellow-300 transform animate-popup">
        <h2 className="text-5xl font-black text-white drop-shadow-lg mb-4">تحدي اليوم اكتمل!</h2>
        <div className="text-8xl animate-bounce">🏆</div>
        <p className="text-4xl font-black text-yellow-300 mt-4 shadow-lg">
          مكافأة خاصة!
        </p>
        <div className="flex justify-center items-center gap-6 mt-4 text-3xl font-bold text-white">
            <span>+5 ⭐</span>
            <span>+1 💎</span>
        </div>
      </div>
    </div>
  );
};

export default ChallengeRewardModal;