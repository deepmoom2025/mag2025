import React from 'react';

export type ActivityType = 'arabic' | 'math' | 'science' | 'art' | 'enrichment' | 'story' | 'stickerAlbum' | 'smartFriend';

export interface DailyChallenge {
  id: string;
  description: string;
  type: ActivityType;
  target: number;
  progress: number;
  completed: boolean;
}

export interface Profile {
  name: string;
  avatar: string;
  stars: number;
  unlockedStickers: string[];
  progressLevel: number;
  dailyChallenge: DailyChallenge | null;
  lastChallengeDate: string | null;
  theme?: string;
}

export interface Sticker {
  id: string;
  name: string;
  emoji: string;
  isRare?: boolean;
}

export interface Letter {
    char: string;
    name: string;
    emoji: string;
}

export interface ActivityProps {
  onCorrect: () => void;
  playSound: (type: 'success' | 'click' | 'fail') => void;
}

export interface Shape {
    name: string;
    component: React.FC<{className?: string}>;
    color: string;
}

export interface WorldItem {
  id: string;
  emoji: string;
}

export interface PlacedItem extends WorldItem {
  instanceId: number;
  x: number;
  y: number;
  z: number;
}

export interface AnimalSound {
  id: string;
  name: string;
  emoji: string;
  soundUrl: string;
}