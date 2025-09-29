import React from 'react';

// FIX: Implemented missing SVG icon components.
export const MapIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className || "w-6 h-6"} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13v-6m0 6l6-3m-6 3V7m6 10l5.447 2.724A1 1 0 0021 16.382V5.618a1 1 0 00-1.447-.894L15 7m0 10v-6m0 6l-6-3"></path></svg>
);

export const AlbumIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className || "w-6 h-6"} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h12a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V6z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 13l3-3 3 3m-3-3v8"></path></svg>
);

export const CircleIcon: React.FC<{ className?: string; style?: React.CSSProperties }> = ({ className, style }) => (
    <svg className={className} style={style} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="45" fill="currentColor" />
    </svg>
);

export const SquareIcon: React.FC<{ className?: string; style?: React.CSSProperties }> = ({ className, style }) => (
    <svg className={className} style={style} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <rect x="5" y="5" width="90" height="90" fill="currentColor" />
    </svg>
);

export const TriangleIcon: React.FC<{ className?: string; style?: React.CSSProperties }> = ({ className, style }) => (
    <svg className={className} style={style} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <polygon points="50,5 95,95 5,95" fill="currentColor" />
    </svg>
);

export const RectangleIcon: React.FC<{ className?: string; style?: React.CSSProperties }> = ({ className, style }) => (
    <svg className={className} style={style} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <rect x="5" y="25" width="90" height="50" fill="currentColor" />
    </svg>
);

export const StarIcon: React.FC<{ className?: string; style?: React.CSSProperties }> = ({ className, style }) => (
    <svg className={className} style={style} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <polygon points="50,5 61,40 98,40 68,62 79,96 50,75 21,96 32,62 2,40 39,40" fill="currentColor" />
    </svg>
);

export const HeartIcon: React.FC<{ className?: string; style?: React.CSSProperties }> = ({ className, style }) => (
    <svg className={className} style={style} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <path d="M 50,30 C 20,10 20,60 50,85 C 80,60 80,10 50,30 Z" fill="currentColor" />
    </svg>
);

export const OvalIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="50" cy="50" rx="45" ry="30" fill="currentColor" />
    </svg>
);

export const EraserIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className || "w-6 h-6"} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 4H8l-7 8 7 8h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z"></path><line x1="18" y1="9" x2="12" y2="15"></line><line x1="12" y1="9" x2="18" y2="15"></line></svg>
);

export const TrashIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className || "w-6 h-6"} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
);

export const MicrophoneIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className || "w-6 h-6"} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"></path></svg>
);

export const StopIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className || "w-6 h-6"} fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M5 5h10v10H5V5z" clipRule="evenodd"></path></svg>
);

export const GiftIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className || "w-6 h-6"} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4H5z"></path></svg>
);

export const LockIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className || "w-6 h-6"} fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M10 1a3 3 0 00-3 3v1H6a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-1V4a3 3 0 00-3-3zM8 5a2 2 0 114 0v1H8V5z" clipRule="evenodd"></path></svg>
);

// --- New Main Menu Icons ---
const IconWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <svg viewBox="0 0 100 100" className="w-16 h-16 md:w-20 h-20 drop-shadow-lg">{children}</svg>
);

export const ArabicIcon: React.FC = () => (
    <IconWrapper>
        <rect width="100" height="100" rx="20" fill="url(#grad-red)"/>
        <text x="50" y="70" textAnchor="middle" fontSize="60" fill="white" fontFamily="Tajawal, sans-serif" fontWeight="bold">أ</text>
        <defs><linearGradient id="grad-red" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#f87171"/><stop offset="100%" stopColor="#ef4444"/></linearGradient></defs>
    </IconWrapper>
);

export const MathIcon: React.FC = () => (
    <IconWrapper>
        <rect width="100" height="100" rx="20" fill="url(#grad-blue)"/>
        <text x="50" y="70" textAnchor="middle" fontSize="60" fill="white" fontFamily="monospace" fontWeight="bold">2+1</text>
        <defs><linearGradient id="grad-blue" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#60a5fa"/><stop offset="100%" stopColor="#3b82f6"/></linearGradient></defs>
    </IconWrapper>
);

export const ScienceIcon: React.FC = () => (
    <IconWrapper>
        <rect width="100" height="100" rx="20" fill="url(#grad-green)"/>
        <text x="50" y="75" textAnchor="middle" fontSize="70">🔬</text>
        <defs><linearGradient id="grad-green" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#4ade80"/><stop offset="100%" stopColor="#22c55e"/></linearGradient></defs>
    </IconWrapper>
);

export const ArtIcon: React.FC = () => (
    <IconWrapper>
        <rect width="100" height="100" rx="20" fill="url(#grad-purple)"/>
        <text x="50" y="75" textAnchor="middle" fontSize="70">🎨</text>
        <defs><linearGradient id="grad-purple" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#c084fc"/><stop offset="100%" stopColor="#a855f7"/></linearGradient></defs>
    </IconWrapper>
);

export const EnrichmentIcon: React.FC = () => (
    <IconWrapper>
        <rect width="100" height="100" rx="20" fill="url(#grad-yellow)"/>
        <text x="50" y="75" textAnchor="middle" fontSize="70">💡</text>
        <defs><linearGradient id="grad-yellow" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#facc15"/><stop offset="100%" stopColor="#eab308"/></linearGradient></defs>
    </IconWrapper>
);

export const StoryIcon: React.FC = () => (
    <IconWrapper>
        <rect width="100" height="100" rx="20" fill="url(#grad-pink)"/>
        <text x="50" y="75" textAnchor="middle" fontSize="70">📖</text>
        <defs><linearGradient id="grad-pink" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#f472b6"/><stop offset="100%" stopColor="#ec4899"/></linearGradient></defs>
    </IconWrapper>
);

export const SmartFriendIcon: React.FC = () => (
    <IconWrapper>
        <rect width="100" height="100" rx="20" fill="url(#grad-sky)"/>
        <text x="50" y="75" textAnchor="middle" fontSize="70">🤖</text>
        <defs><linearGradient id="grad-sky" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#38bdf8"/><stop offset="100%" stopColor="#0ea5e9"/></linearGradient></defs>
    </IconWrapper>
);