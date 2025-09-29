import React from 'react';
import { DailyChallenge } from '../types';
import { GiftIcon } from './Icons';

interface DailyChallengeDisplayProps {
  challenge: DailyChallenge | null;
}

const DailyChallengeDisplay: React.FC<DailyChallengeDisplayProps> = ({ challenge }) => {
  if (!challenge) {
    return null; // Don't render if there's no challenge
  }

  const progressPercentage = challenge.target > 0 ? (challenge.progress / challenge.target) * 100 : 0;

  return (
    <div className="daily-challenge-container">
      <div className="challenge-header">
        <GiftIcon className="w-6 h-6 text-yellow-300" />
        <h3 className="challenge-title">تحدي اليوم</h3>
      </div>
      <p className="challenge-description">{challenge.description}</p>
      
      {!challenge.completed ? (
        <div className="challenge-progress">
          <div className="progress-bar-background">
            <div 
              className="progress-bar-foreground"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
          <span className="progress-text">{challenge.progress} / {challenge.target}</span>
        </div>
      ) : (
        <div className="challenge-completed">
          <span className="text-2xl">✅</span>
          <p>أحسنت! أكملت التحدي!</p>
        </div>
      )}
    </div>
  );
};

export default DailyChallengeDisplay;
