import React, { useState } from 'react';
import { AVATARS, THEMES } from '../constants';
import { Profile } from '../types';

interface ProfileCreationProps {
  onProfileCreate: (profile: Profile) => void;
  playSound: (type: 'success' | 'click' | 'fail') => void;
}

const ProfileCreation: React.FC<ProfileCreationProps> = ({ onProfileCreate, playSound }) => {
  const [name, setName] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState<string | null>(null);
  const [selectedTheme, setSelectedTheme] = useState<string>(THEMES.default.id);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && selectedAvatar) {
      onProfileCreate({
        name: name.trim(),
        avatar: selectedAvatar,
        stars: 0,
        unlockedStickers: [],
        progressLevel: 0,
        dailyChallenge: null,
        lastChallengeDate: null,
        theme: selectedTheme,
      });
    }
  };

  const handleAvatarClick = (avatar: string) => {
    playSound('click');
    setSelectedAvatar(avatar);
  };

  const handleThemeClick = (themeId: string) => {
    playSound('click');
    setSelectedTheme(themeId);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-cyan-200 to-blue-400 flex flex-col justify-center items-center p-4">
      <div className="bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-2xl w-full max-w-2xl text-center animate-scale-in-center">
        <h1 className="text-4xl md:text-5xl font-black text-blue-800 mb-2">مرحباً بك!</h1>
        <p className="text-xl text-gray-600 mb-8">لننشئ ملفك الشخصي لكي نبدأ المرح</p>
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-8">
          <div>
            <label htmlFor="name" className="text-2xl font-bold text-gray-700 mb-3 block">أولاً، ما هو اسمك؟</label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="اكتب اسمك هنا"
              className="w-full max-w-sm mx-auto text-2xl p-4 rounded-xl border-4 border-blue-300 focus:border-blue-500 focus:ring-blue-500 focus:outline-none text-center shadow-inner"
              required
              aria-label="أدخل اسمك"
            />
          </div>

          <div>
            <h2 className="text-2xl font-bold text-gray-700 mb-4">والآن، اختر صورة رمزية</h2>
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-4 max-w-md mx-auto" role="radiogroup" aria-label="اختر صورة رمزية">
              {AVATARS.map((avatar) => (
                <button
                  type="button"
                  key={avatar}
                  onClick={() => handleAvatarClick(avatar)}
                  role="radio"
                  aria-checked={selectedAvatar === avatar}
                  aria-label={`الصورة الرمزية ${avatar}`}
                  className={`aspect-square text-5xl rounded-full transition-transform transform hover:scale-110 active:scale-100 flex items-center justify-center border-4 ${selectedAvatar === avatar ? 'border-green-500 bg-yellow-200 scale-110' : 'border-transparent bg-white/70'}`}
                >
                  {avatar}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-gray-700 mb-4">اختر المظهر المفضل لديك</h2>
            <div className="flex justify-center gap-4">
                {Object.values(THEMES).map(theme => (
                    <button
                        type="button"
                        key={theme.id}
                        onClick={() => handleThemeClick(theme.id)}
                        className={`p-2 rounded-xl border-4 transition-all transform ${selectedTheme === theme.id ? 'border-green-500 scale-105' : 'border-transparent hover:scale-105'}`}
                    >
                        <div className={`w-24 h-16 rounded-lg ${theme.class} flex items-center justify-center text-white font-bold shadow-inner`}>
                            {theme.name}
                        </div>
                    </button>
                ))}
            </div>
          </div>
          
          <button
            type="submit"
            disabled={!name.trim() || !selectedAvatar}
            className="w-full max-w-md mx-auto bg-green-500 text-white font-black text-3xl py-4 rounded-2xl transition-all duration-150 border-b-8 border-green-700 hover:-translate-y-1 active:translate-y-1 active:border-b-4 active:brightness-95 disabled:bg-gray-400 disabled:border-gray-500 disabled:transform-none disabled:cursor-not-allowed"
          >
            🎉 لنبدأ اللعب!
          </button>
        </form>
      </div>
    </div>
  );
};

export default ProfileCreation;