import React, { useState, useCallback, useRef, useEffect } from 'react';
import { MapIcon, AlbumIcon } from './components/Icons';
import AdventureMap from './components/MainMenu'; // Renamed internally, file is the same
import ArabicActivities from './features/arabic/ArabicActivities';
import MathActivities from './features/math/MathActivities';
import ScienceActivities from './features/science/ScienceActivities';
import ArtActivities from './features/art/ArtActivities';
import MemoryGame from './features/enrichment/MemoryGame';
import StoryTime from './features/story/StoryTime';
import SmartFriend from './features/smart-friend/SmartFriend';
import RewardModal from './components/RewardModal';
import StickerRewardModal from './components/StickerRewardModal';
import ChallengeRewardModal from './components/ChallengeRewardModal';
import StickerAlbum from './features/stickers/StickerAlbum';
import { ActivityType, Profile, Sticker, DailyChallenge } from './types';
import ProfileCreation from './components/ProfileCreation';
import { STICKERS, DAILY_CHALLENGES_LIST, THEMES } from './constants';
import Confetti from './components/Confetti';

export const LEARNING_PATH: ActivityType[] = ['arabic', 'math', 'science', 'enrichment'];

const App: React.FC = () => {
  const [currentActivity, setCurrentActivity] = useState<ActivityType | 'menu'>('menu');
  const [profile, setProfile] = useState<Profile | null>(null);
  const [isLoadingProfile, setIsLoadingProfile] = useState<boolean>(true);
  const [showReward, setShowReward] = useState<boolean>(false);
  const [showChallengeReward, setShowChallengeReward] = useState<boolean>(false);
  const [newlyUnlockedSticker, setNewlyUnlockedSticker] = useState<Sticker | null>(null);
  const [showConfetti, setShowConfetti] = useState<boolean>(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const prevUnlockedCount = useRef(profile?.unlockedStickers?.length ?? 0);

  // Load profile from localStorage and check for daily challenge update
  useEffect(() => {
    try {
      const savedProfile = localStorage.getItem('childProfile');
      if (savedProfile) {
        let parsedProfile: Profile = JSON.parse(savedProfile);
        
        // Backward compatibility checks
        if (!parsedProfile.unlockedStickers) parsedProfile.unlockedStickers = [];
        if (parsedProfile.progressLevel === undefined) parsedProfile.progressLevel = 0;
        if (parsedProfile.dailyChallenge === undefined) parsedProfile.dailyChallenge = null;
        if (parsedProfile.lastChallengeDate === undefined) parsedProfile.lastChallengeDate = null;
        if (parsedProfile.theme === undefined) parsedProfile.theme = THEMES.default.id;
        
        // Daily Challenge Logic
        const today = new Date().toISOString().split('T')[0];
        if (parsedProfile.lastChallengeDate !== today) {
            const newChallenge = DAILY_CHALLENGES_LIST[Math.floor(Math.random() * DAILY_CHALLENGES_LIST.length)];
            parsedProfile.dailyChallenge = { ...newChallenge, progress: 0, completed: false };
            parsedProfile.lastChallengeDate = today;
        }

        setProfile(parsedProfile);
      }
    } catch (error) {
      console.error("Failed to parse profile from localStorage", error);
    }
    setIsLoadingProfile(false);
  }, []);

  // Save profile to localStorage whenever it changes
  useEffect(() => {
    if (profile) {
      try {
        localStorage.setItem('childProfile', JSON.stringify(profile));
      } catch (error) {
        console.error("Failed to save profile to localStorage", error);
      }
    }
  }, [profile]);

  // Effect to detect a new sticker and show the reward modal
  useEffect(() => {
    const currentUnlockedCount = profile?.unlockedStickers?.length ?? 0;
    if (profile && currentUnlockedCount > prevUnlockedCount.current) {
        const lastUnlockedId = profile.unlockedStickers[profile.unlockedStickers.length - 1];
        const newSticker = STICKERS.find(s => s.id === lastUnlockedId);
        if (newSticker) {
            // Avoid showing sticker modal if it's part of the challenge reward
            if (!showChallengeReward) {
                setNewlyUnlockedSticker(newSticker);
                setTimeout(() => setNewlyUnlockedSticker(null), 3000);
            }
        }
    }
    prevUnlockedCount.current = currentUnlockedCount;
  }, [profile?.unlockedStickers, showChallengeReward]);


  const playSound = useCallback((type: 'success' | 'click' | 'fail') => {
    if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') {
      try {
        audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      } catch (e) {
        console.error("Web Audio API is not supported in this browser");
        return;
      }
    }
    
    const audioCtx = audioCtxRef.current;

    const executeSoundPlayback = () => {
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      
      const now = audioCtx.currentTime;
      gainNode.gain.setValueAtTime(0.1, now);
      
      oscillator.start();

      switch (type) {
        case 'click':
          oscillator.type = 'sine';
          oscillator.frequency.setValueAtTime(600, now);
          gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);
          oscillator.stop(now + 0.1);
          break;
        case 'success':
          oscillator.type = 'triangle';
          oscillator.frequency.setValueAtTime(523.25, now); // C5
          oscillator.frequency.linearRampToValueAtTime(659.25, now + 0.1); // E5
          oscillator.frequency.linearRampToValueAtTime(783.99, now + 0.2); // G5
          gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);
          oscillator.stop(now + 0.3);
          break;
        case 'fail':
          oscillator.type = 'sawtooth';
          oscillator.frequency.setValueAtTime(200, now);
          oscillator.frequency.exponentialRampToValueAtTime(100, now + 0.2);
          gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);
          oscillator.stop(now + 0.3);
          break;
      }
    };

    try {
      if (audioCtx.state === 'suspended') {
        audioCtx.resume().then(executeSoundPlayback).catch(error => {
          console.error("Failed to resume the audio context:", error);
        });
      } else {
        executeSoundPlayback();
      }
    } catch (e) {
      console.error("Could not play sound due to an error:", e);
    }
  }, []);

  const handleSelectActivity = (activity: ActivityType) => {
    playSound('click');
    setCurrentActivity(activity);
  };

  const handleGoToMap = () => {
    playSound('click');
    setCurrentActivity('menu');
  };
  
  const handleProfileCreate = (newProfile: Profile) => {
    playSound('success');
    setProfile(newProfile);
  };

  const addStar = useCallback(() => {
    // This function now only handles star and sticker logic
    setProfile(p => {
      if (!p) return null;

      const newStars = p.stars + 1;
      const currentUnlockedIds = p.unlockedStickers || [];
      let newUnlockedStickers = currentUnlockedIds;
      
      const regularStickers = STICKERS.filter(s => !s.isRare);
      const unlockedRegularStickersCount = currentUnlockedIds.filter(id => regularStickers.some(s => s.id === id)).length;
      
      const targetStickerCount = Math.floor(newStars / 5);

      if (newStars > 0 && targetStickerCount > unlockedRegularStickersCount) {
          const nextStickerToUnlock = regularStickers.find(s => !currentUnlockedIds.includes(s.id));
          if (nextStickerToUnlock) {
              newUnlockedStickers = [...currentUnlockedIds, nextStickerToUnlock.id];
          }
      }
      
      if(newUnlockedStickers.length === currentUnlockedIds.length) {
           setShowReward(true);
           setTimeout(() => setShowReward(false), 2000);
      }

      return {
          ...p,
          stars: newStars,
          unlockedStickers: newUnlockedStickers,
      };
    });
  }, []);

  const handleChallengeCompletion = useCallback(() => {
    setShowChallengeReward(true);
    setTimeout(() => setShowChallengeReward(false), 4000); // Show modal for 4 seconds

    setProfile(p => {
        if (!p) return null;
        const rewardSticker = STICKERS.find(s => s.isRare);
        let newUnlockedStickers = p.unlockedStickers;
        if (rewardSticker && !p.unlockedStickers.includes(rewardSticker.id)) {
            newUnlockedStickers = [...p.unlockedStickers, rewardSticker.id];
        }

        return {
            ...p,
            stars: p.stars + 5,
            unlockedStickers: newUnlockedStickers,
        };
    });
  }, []);

  const handleActivityCompletion = useCallback(() => {
    playSound('success');
    addStar();
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 3000);

    // Learning Path Progression
    setProfile(p => {
        if (!p) return null;

        const currentRequiredActivity = LEARNING_PATH[p.progressLevel];
        let newProgressLevel = p.progressLevel;
        if (currentActivity === currentRequiredActivity && p.progressLevel < LEARNING_PATH.length) {
            newProgressLevel = p.progressLevel + 1;
        }
        
        // Daily Challenge Progression
        let updatedChallenge = p.dailyChallenge;
        if (p.dailyChallenge && !p.dailyChallenge.completed && p.dailyChallenge.type === currentActivity) {
            const newProgress = p.dailyChallenge.progress + 1;
            const isCompleted = newProgress >= p.dailyChallenge.target;
            updatedChallenge = {
                ...p.dailyChallenge,
                progress: newProgress,
                completed: isCompleted,
            };
            if(isCompleted) {
                // Defer reward to avoid React batching issues with state
                setTimeout(handleChallengeCompletion, 100);
            }
        }
        
        return { ...p, progressLevel: newProgressLevel, dailyChallenge: updatedChallenge };
    });
  }, [addStar, currentActivity, playSound, handleChallengeCompletion]);
  
  const renderActivity = () => {
    switch (currentActivity) {
      case 'arabic': return <ArabicActivities onCorrect={handleActivityCompletion} playSound={playSound} />;
      case 'math': return <MathActivities onCorrect={handleActivityCompletion} playSound={playSound} />;
      case 'science': return <ScienceActivities onCorrect={handleActivityCompletion} playSound={playSound} />;
      case 'art': return <ArtActivities playSound={playSound} />;
      case 'enrichment': return <MemoryGame onCorrect={handleActivityCompletion} playSound={playSound} />;
      case 'story': return <StoryTime playSound={playSound} />;
      case 'smartFriend': return <SmartFriend playSound={playSound} />;
      case 'stickerAlbum': return <StickerAlbum unlockedStickers={profile?.unlockedStickers ?? []} />;
      case 'menu': default: return <AdventureMap onSelectActivity={handleSelectActivity} progressLevel={profile?.progressLevel ?? 0} dailyChallenge={profile?.dailyChallenge ?? null} />;
    }
  };

  if (isLoadingProfile) {
    return (
      <div className="min-h-screen theme-default flex justify-center items-center">
        <div className="text-white text-3xl font-bold">تحميل...</div>
      </div>
    );
  }
  
  if (!profile) {
    return <ProfileCreation onProfileCreate={handleProfileCreate} playSound={playSound} />;
  }
  
  const getActivityTitle = () => {
    switch(currentActivity) {
      case 'stickerAlbum': return 'ألبوم الملصقات';
      case 'smartFriend': return 'صديقي الذكي';
      case 'menu': return 'تطبيق روضة الكربوس التفاعلي';
      default: return '';
    }
  }

  const theme = profile?.theme || THEMES.default.id;
  const themeClass = (THEMES as any)[theme]?.class || THEMES.default.class;

  return (
    <div className={`min-h-screen text-gray-800 overflow-y-auto relative p-4 ${themeClass}`}>
      <div className="absolute top-10 -left-10 w-32 h-32 bg-white rounded-full opacity-30 animate-gentle-float" style={{animationDuration: '20s'}}></div>
      <div className="absolute top-20 -right-12 w-48 h-48 bg-white rounded-full opacity-30 animate-gentle-float" style={{animationDuration: '25s', animationDelay: '-5s'}}></div>
      <div className="absolute bottom-5 left-20 w-24 h-24 bg-white rounded-full opacity-30 animate-gentle-float" style={{animationDuration: '18s', animationDelay: '-10s'}}></div>
      <div className="absolute bottom-10 right-5 w-16 h-16 bg-white rounded-full opacity-30 animate-gentle-float" style={{animationDuration: '22s', animationDelay: '-8s'}}></div>
      
      <header className="flex justify-between items-center mb-4 relative z-10">
        <div className="flex items-center gap-3">
          <div className="text-5xl bg-white/50 rounded-full p-1 shadow-md w-20 h-20 flex justify-center items-center">
            {profile.avatar}
          </div>
          <div>
            <h2 className="text-xl font-bold text-white drop-shadow-md">{profile.name}</h2>
            <div className="flex items-center gap-2">
                <div className="bg-yellow-400 text-yellow-800 border-b-4 border-yellow-600 font-bold text-2xl px-4 py-1 rounded-full shadow-lg flex items-center gap-2">
                    <span>⭐</span>
                    <span>{profile.stars}</span>
                </div>
                <button
                    onClick={() => handleSelectActivity('stickerAlbum')}
                    className="bg-purple-500 text-white p-3 rounded-full shadow-lg transition-all duration-150 border-b-4 border-purple-700 hover:-translate-y-0.5 active:translate-y-0.5 active:border-b-2 active:brightness-95"
                    aria-label="ألبوم الملصقات"
                >
                    <AlbumIcon />
                </button>
            </div>
          </div>
        </div>

        <h1 className="text-3xl md:text-5xl font-black text-white drop-shadow-lg text-center px-4">
          {getActivityTitle()}
        </h1>

        {currentActivity !== 'menu' && (
          <button
            onClick={handleGoToMap}
            className="bg-green-500 text-white font-bold text-xl px-4 py-3 rounded-2xl shadow-lg transition-all duration-150 border-b-4 border-green-700 hover:-translate-y-0.5 active:translate-y-0.5 active:border-b-2 active:brightness-95 flex items-center gap-2"
          >
            <span className="hidden md:inline">الخريطة</span>
            <MapIcon />
          </button>
        )}
      </header>

      <main className="relative z-10" key={currentActivity}>
        {renderActivity()}
      </main>

      {showReward && <RewardModal />}
      {showChallengeReward && <ChallengeRewardModal />}
      {newlyUnlockedSticker && <StickerRewardModal sticker={newlyUnlockedSticker} />}
      {showConfetti && <Confetti />}
    </div>
  );
};

export default App;