import React, { useState } from 'react';

// Simplified props
interface ColoringBookProps {
    playSound: (type: 'success' | 'click' | 'fail') => void;
}

const PALETTE_COLORS = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#8b5cf6', '#ec4899', '#78716c', '#ffffff', '#000000'];
const BRUSH_SIZES: Record<string, number> = { 'صغير': 2, 'متوسط': 4, 'كبير': 6 };

// --- Define SVG Components ---
interface DrawingProps {
    fills: Record<string, string>;
    onClick: (part: string) => void;
    strokeWidth: number;
}

const HouseDrawing: React.FC<DrawingProps> = ({ fills, onClick, strokeWidth }) => (
    <svg width="400" height="400" viewBox="0 0 200 200">
        <circle cx="40" cy="40" r="25" fill={fills.sun || '#fff'} stroke="black" strokeWidth={strokeWidth} onClick={() => onClick('sun')} className="cursor-pointer transition-colors hover:stroke-blue-400" />
        <rect x="50" y="100" width="100" height="80" fill={fills.house || '#fff'} stroke="black" strokeWidth={strokeWidth} onClick={() => onClick('house')} className="cursor-pointer transition-colors hover:stroke-blue-400" />
        <polygon points="40,100 160,100 100,50" fill={fills.roof || '#fff'} stroke="black" strokeWidth={strokeWidth} onClick={() => onClick('roof')} className="cursor-pointer transition-colors hover:stroke-blue-400" />
        <rect x="90" y="140" width="20" height="40" fill={fills.door || '#fff'} stroke="black" strokeWidth={strokeWidth} onClick={() => onClick('door')} className="cursor-pointer transition-colors hover:stroke-blue-400" />
    </svg>
);

const CarDrawing: React.FC<DrawingProps> = ({ fills, onClick, strokeWidth }) => (
    <svg width="400" height="400" viewBox="0 0 200 200">
        <rect x="30" y="80" width="140" height="50" fill={fills.body || '#fff'} stroke="black" strokeWidth={strokeWidth} onClick={() => onClick('body')} className="cursor-pointer transition-colors hover:stroke-blue-400"/>
        <path d="M 50 80 Q 70 50 130 50 L 150 80 Z" fill={fills.top || '#fff'} stroke="black" strokeWidth={strokeWidth} onClick={() => onClick('top')} className="cursor-pointer transition-colors hover:stroke-blue-400"/>
        <circle cx="60" cy="130" r="15" fill={fills.wheel1 || '#fff'} stroke="black" strokeWidth={strokeWidth} onClick={() => onClick('wheel1')} className="cursor-pointer transition-colors hover:stroke-blue-400"/>
        <circle cx="140" cy="130" r="15" fill={fills.wheel2 || '#fff'} stroke="black" strokeWidth={strokeWidth} onClick={() => onClick('wheel2')} className="cursor-pointer transition-colors hover:stroke-blue-400"/>
    </svg>
);

const ButterflyDrawing: React.FC<DrawingProps> = ({ fills, onClick, strokeWidth }) => (
    <svg width="400" height="400" viewBox="0 0 200 200">
        <path d="M 100 80 C 40 20, 40 180, 100 120" fill={fills.leftWing || '#fff'} stroke="black" strokeWidth={strokeWidth} onClick={() => onClick('leftWing')} className="cursor-pointer transition-colors hover:stroke-blue-400"/>
        <path d="M 100 80 C 160 20, 160 180, 100 120" fill={fills.rightWing || '#fff'} stroke="black" strokeWidth={strokeWidth} onClick={() => onClick('rightWing')} className="cursor-pointer transition-colors hover:stroke-blue-400"/>
        <ellipse cx="100" cy="100" rx="10" ry="40" fill={fills.body || '#fff'} stroke="black" strokeWidth={strokeWidth} onClick={() => onClick('body')} className="cursor-pointer transition-colors hover:stroke-blue-400"/>
    </svg>
);

// --- Coloring Pages Data ---
const COLORING_PAGES = [
    { id: 'house', name: 'بيت', thumbnail: '🏠', component: HouseDrawing, parts: { sun: '#fff', house: '#fff', roof: '#fff', door: '#fff' } },
    { id: 'car', name: 'سيارة', thumbnail: '🚗', component: CarDrawing, parts: { body: '#fff', top: '#fff', wheel1: '#fff', wheel2: '#fff' } },
    { id: 'butterfly', name: 'فراشة', thumbnail: '🦋', component: ButterflyDrawing, parts: { leftWing: '#fff', rightWing: '#fff', body: '#fff' } },
];

const ColoringBook: React.FC<ColoringBookProps> = ({ playSound }) => {
    const [selectedPage, setSelectedPage] = useState<typeof COLORING_PAGES[0] | null>(null);
    const [selectedColor, setSelectedColor] = useState<string>(PALETTE_COLORS[0]);
    const [fills, setFills] = useState<Record<string, string>>({});
    const [strokeWidth, setStrokeWidth] = useState(2);

    const handleSelectPage = (page: typeof COLORING_PAGES[0]) => {
        playSound('click');
        setSelectedPage(page);
        setFills(page.parts);
    };

    const handlePartClick = (part: string) => {
        playSound('click');
        setFills(prevFills => ({
            ...prevFills,
            [part]: selectedColor,
        }));
    };
    
    const resetColors = () => {
        playSound('click');
        if (selectedPage) {
            setFills(selectedPage.parts);
        }
    };

    if (!selectedPage) {
        return (
            <div className="flex flex-col md:flex-row items-center justify-center gap-8">
                {COLORING_PAGES.map(page => (
                    <button
                        key={page.id}
                        onClick={() => handleSelectPage(page)}
                        className="bg-white p-6 rounded-2xl shadow-lg w-48 h-48 flex flex-col justify-center items-center gap-4 transform hover:scale-105 transition-transform active:scale-100 active:brightness-95"
                    >
                        <span className="text-7xl">{page.thumbnail}</span>
                        <span className="text-2xl font-bold">{page.name}</span>
                    </button>
                ))}
            </div>
        );
    }

    const DrawingComponent = selectedPage.component;

    return (
        <div>
             <button onClick={() => setSelectedPage(null)} className="bg-gray-400 text-white px-4 py-2 rounded-lg mb-4 hover:bg-gray-500 transition-transform active:scale-95">
                → اختر رسمة أخرى
            </button>
            <div className="flex flex-col lg:flex-row items-center justify-center gap-8">
                <div className="flex flex-row lg:flex-col gap-3 p-3 bg-white/50 rounded-2xl shadow-md">
                    <div className="flex flex-col gap-2">
                        <h3 className="font-bold text-center text-gray-600">الألوان</h3>
                        <div className="flex flex-wrap lg:flex-col gap-2">
                            {PALETTE_COLORS.map(color => (
                                <button
                                    key={color}
                                    onClick={() => { playSound('click'); setSelectedColor(color); }}
                                    className={`w-12 h-12 md:w-14 md:h-14 rounded-full transition-transform transform hover:scale-110 active:scale-100 shadow-sm border-4 ${selectedColor === color ? 'border-blue-500 scale-110' : 'border-transparent'}`}
                                    style={{ backgroundColor: color }}
                                    aria-label={`Select color ${color}`}
                                />
                            ))}
                        </div>
                    </div>
                     <div className="flex flex-col gap-2">
                        <h3 className="font-bold text-center text-gray-600">حجم الخط</h3>
                        {Object.entries(BRUSH_SIZES).map(([name, size]) => (
                            <button
                                key={name}
                                onClick={() => { playSound('click'); setStrokeWidth(size); }}
                                className={`p-2 rounded-lg font-semibold transition-all w-full ${strokeWidth === size ? 'bg-blue-200 border-blue-500 ring-2 ring-blue-500' : 'bg-white hover:bg-gray-100 active:bg-gray-200 active:scale-95'}`}
                            >
                                {name}
                            </button>
                        ))}
                    </div>
                </div>
                <div className="bg-white rounded-2xl shadow-lg p-4">
                    <DrawingComponent fills={fills} onClick={handlePartClick} strokeWidth={strokeWidth} />
                </div>
                <div className="self-center lg:self-start">
                    <button 
                        onClick={resetColors}
                        className="bg-red-500 text-white font-bold py-3 px-5 rounded-lg text-lg hover:bg-red-600 active:bg-red-700 active:scale-95 transition-colors shadow-md"
                    >
                        إعادة ضبط
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ColoringBook;