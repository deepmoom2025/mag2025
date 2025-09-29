import React from 'react';

const CONFETTI_COUNT = 100;
const COLORS = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#8b5cf6', '#ec4899'];

const ConfettiPiece: React.FC<{ index: number }> = ({ index }) => {
    const randomX = Math.random() * 100 - 50; // vw
    const randomY = Math.random() * 100 - 50; // vh
    const randomRot = Math.random() * 360;
    const duration = 1.5 + Math.random() * 1.5;
    const delay = Math.random() * 0.5;

    // FIX: Correctly type the style object to allow for CSS custom properties.
    const style: React.CSSProperties & {
        '--x': string;
        '--y': string;
        '--r': string;
    } = {
        '--x': `${randomX}vw`,
        '--y': `${randomY}vh`,
        '--r': `${randomRot}deg`,
        width: `${Math.random() * 8 + 6}px`,
        height: `${Math.random() * 8 + 6}px`,
        backgroundColor: COLORS[index % COLORS.length],
        animation: `confetti-burst ${duration}s ease-out ${delay}s forwards`,
    };

    return <div style={style} className="absolute top-1/2 left-1/2 opacity-0" />;
};

const Confetti: React.FC = () => {
    return (
        <div className="fixed inset-0 w-full h-full pointer-events-none z-[100]">
            {Array.from({ length: CONFETTI_COUNT }).map((_, i) => (
                <ConfettiPiece key={i} index={i} />
            ))}
        </div>
    );
};

export default Confetti;