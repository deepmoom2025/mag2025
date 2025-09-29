import React from 'react';
import { ActivityType, DailyChallenge } from '../types';
import DailyChallengeDisplay from './DailyChallengeDisplay';
import { 
    LockIcon,
    ArabicIcon,
    MathIcon,
    ScienceIcon,
    ArtIcon,
    EnrichmentIcon,
    StoryIcon,
    SmartFriendIcon
} from './Icons';

interface AdventureMapProps {
  onSelectActivity: (activity: ActivityType) => void;
  progressLevel: number;
  dailyChallenge: DailyChallenge | null;
}

const activities = [
  // Learning Path
  { id: 'arabic', name: 'واحة الحروف', icon: ArabicIcon, requiredLevel: 0, color: 'bg-red-500', shadow: 'border-red-700' },
  { id: 'math', name: 'جبل الأرقام', icon: MathIcon, requiredLevel: 1, color: 'bg-blue-500', shadow: 'border-blue-700' },
  { id: 'science', name: 'غابة العلوم', icon: ScienceIcon, requiredLevel: 2, color: 'bg-green-500', shadow: 'border-green-700' },
  { id: 'enrichment', name: 'كهف الذاكرة', icon: EnrichmentIcon, requiredLevel: 3, color: 'bg-yellow-500', shadow: 'border-yellow-700' },
  
  // Always available
  { id: 'art', name: 'استوديو الفن', icon: ArtIcon, color: 'bg-purple-500', shadow: 'border-purple-700' },
  { id: 'story', name: 'مسرح القصص', icon: StoryIcon, color: 'bg-pink-500', shadow: 'border-pink-700' },
  { id: 'smartFriend', name: 'صديقي الذكي', icon: SmartFriendIcon, color: 'bg-sky-500', shadow: 'border-sky-700' },
];

const AdventureMap: React.FC<AdventureMapProps> = ({ onSelectActivity, progressLevel, dailyChallenge }) => {
  return (
    <div className="w-full max-w-6xl mx-auto p-4 flex flex-col gap-8 animate-scale-in-center">
        {/* Daily Challenge */}
        <div className="w-full md:w-96 mx-auto">
            <DailyChallengeDisplay challenge={dailyChallenge} />
        </div>
        
        {/* Activity Buttons */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {activities.map((activity) => {
                const isLocked = activity.requiredLevel !== undefined && progressLevel < activity.requiredLevel;
                const IconComponent = activity.icon;
                return (
                    <button
                        key={activity.id}
                        onClick={() => !isLocked && onSelectActivity(activity.id as ActivityType)}
                        disabled={isLocked}
                        aria-label={isLocked ? `${activity.name} (مغلق)` : activity.name}
                        className={`group relative aspect-square flex flex-col items-center justify-center p-3 text-white font-bold rounded-3xl transition-all duration-150 focus:outline-none focus:ring-4 focus:ring-offset-2 focus:ring-yellow-400 disabled:cursor-not-allowed disabled:transform-none
                        ${isLocked 
                            ? 'bg-gray-400 border-b-8 border-gray-600' 
                            : `${activity.color} ${activity.shadow} border-b-8 hover:-translate-y-1 active:translate-y-1 active:border-b-4 active:brightness-95`
                        }`}
                    >
                       <div className={`relative z-10 flex flex-col items-center justify-center gap-2 transition-all duration-300 ${isLocked ? 'grayscale opacity-60' : ''}`}>
                         <IconComponent />
                         <span className="text-lg md:text-xl drop-shadow-md text-center">{activity.name}</span>
                       </div>
                        
                        {isLocked && (
                            <div className="absolute top-3 right-3 bg-gray-800/70 p-2 rounded-full shadow-lg">
                                <LockIcon className="w-5 h-5 md:w-6 md:h-6 text-white" />
                            </div>
                        )}
                    </button>
                );
            })}
        </div>
    </div>
  );
};

export default AdventureMap;