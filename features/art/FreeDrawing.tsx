import React, { useRef, useEffect, useState, useCallback } from 'react';
import { EraserIcon, TrashIcon } from '../../components/Icons';

interface FreeDrawingProps {
    playSound: (type: 'success' | 'click' | 'fail') => void;
}

const PALETTE_COLORS = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#8b5cf6', '#ec4899', '#000000'];
const BRUSH_SIZES = [5, 10, 20];
const ERASER_COLOR = '#FFFFFF';
const LOCAL_STORAGE_KEY = 'freeDrawingCanvas';

const FreeDrawing: React.FC<FreeDrawingProps> = ({ playSound }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const contextRef = useRef<CanvasRenderingContext2D | null>(null);
    const [isDrawing, setIsDrawing] = useState(false);
    const [color, setColor] = useState(PALETTE_COLORS[0]);
    const [brushSize, setBrushSize] = useState(BRUSH_SIZES[1]);

    const saveCanvas = useCallback(() => {
        const canvas = canvasRef.current;
        if (canvas) {
            const dataUrl = canvas.toDataURL('image/png');
            localStorage.setItem(LOCAL_STORAGE_KEY, dataUrl);
        }
    }, []);

    // Setup canvas and handle resizing
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const context = canvas.getContext('2d');
        if (!context) return;
        contextRef.current = context;

        const setCanvasDimensionsAndLoad = () => {
            const dpr = window.devicePixelRatio || 1;
            const rect = canvas.parentElement!.getBoundingClientRect();
            
            canvas.width = rect.width * dpr;
            canvas.height = rect.height * dpr;

            context.scale(dpr, dpr);
            
            // Re-apply settings after resize
            context.lineCap = 'round';
            context.lineJoin = 'round';
            context.strokeStyle = color;
            context.lineWidth = brushSize;
            
            // Clear and fill with white background
            context.fillStyle = ERASER_COLOR;
            context.fillRect(0, 0, rect.width, rect.height);

            // Load saved drawing
            const savedDrawing = localStorage.getItem(LOCAL_STORAGE_KEY);
            if (savedDrawing) {
                const img = new Image();
                img.onload = () => {
                    context.drawImage(img, 0, 0, rect.width, rect.height);
                };
                img.src = savedDrawing;
            }
        };

        setCanvasDimensionsAndLoad();
        
        // Use ResizeObserver to handle container resize
        const resizeObserver = new ResizeObserver(setCanvasDimensionsAndLoad);
        resizeObserver.observe(canvas.parentElement!);

        return () => {
            resizeObserver.disconnect();
        };
    }, []); // Empty dependency array ensures this runs once on mount
    
    // Update context settings when color or brush size changes
    useEffect(() => {
      const context = contextRef.current;
      if (context) {
        context.strokeStyle = color;
        context.lineWidth = brushSize;
      }
    }, [color, brushSize]);

    const getCoords = (e: React.PointerEvent<HTMLCanvasElement>): { x: number; y: number } | null => {
        const canvas = canvasRef.current;
        if (!canvas) return null;
        const rect = canvas.getBoundingClientRect();
        return {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top
        };
    };

    const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
        const context = contextRef.current;
        const coords = getCoords(e);
        if (context && coords) {
            context.beginPath();
            context.moveTo(coords.x, coords.y);
            // Draw a dot on tap
            context.lineTo(coords.x, coords.y);
            context.stroke();
            setIsDrawing(true);
        }
    };

    const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
        if (!isDrawing) return;
        const context = contextRef.current;
        const coords = getCoords(e);
        if (context && coords) {
            context.lineTo(coords.x, coords.y);
            context.stroke();
        }
    };

    const handlePointerUp = () => {
        const context = contextRef.current;
        if (context) {
            context.closePath();
            setIsDrawing(false);
            saveCanvas();
        }
    };
    
    const clearCanvas = () => {
        playSound('click');
        const canvas = canvasRef.current;
        const context = contextRef.current;
        if (canvas && context) {
            // Get the unscaled width and height
            const rect = canvas.parentElement!.getBoundingClientRect();
            context.fillStyle = ERASER_COLOR;
            context.fillRect(0, 0, rect.width, rect.height);
            localStorage.removeItem(LOCAL_STORAGE_KEY);
        }
    };

    const handleColorSelect = (newColor: string) => {
        playSound('click');
        setColor(newColor);
    };

    const handleBrushSizeSelect = (newSize: number) => {
        playSound('click');
        if (color === ERASER_COLOR) {
            setColor(PALETTE_COLORS[0]);
        }
        setBrushSize(newSize);
    };

    const handleEraserSelect = () => {
        playSound('click');
        setColor(ERASER_COLOR);
    };

    return (
        <div className="flex flex-col md:flex-row gap-4 items-start">
            <div className="w-full md:w-auto flex flex-wrap md:flex-col gap-4 p-3 bg-white/50 rounded-2xl shadow-md">
                <div className="flex flex-col gap-2">
                    <h3 className="font-bold text-center text-gray-600">الألوان</h3>
                    <div className="grid grid-cols-4 md:grid-cols-2 gap-2">
                        {PALETTE_COLORS.map(c => (
                            <button
                                key={c}
                                onClick={() => handleColorSelect(c)}
                                className={`w-10 h-10 rounded-full transition-transform transform hover:scale-110 active:scale-100 shadow-sm border-2 ${color === c && color !== ERASER_COLOR ? 'border-blue-500 scale-110' : 'border-transparent'}`}
                                style={{ backgroundColor: c }}
                                aria-label={`Select color ${c}`}
                            />
                        ))}
                    </div>
                </div>
                <div className="flex flex-col gap-2">
                    <h3 className="font-bold text-center text-gray-600">الحجم</h3>
                     {BRUSH_SIZES.map(size => (
                        <button
                            key={size}
                            onClick={() => handleBrushSizeSelect(size)}
                            className={`w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center transition-transform transform hover:scale-110 active:scale-100 border-2 ${brushSize === size && color !== ERASER_COLOR ? 'border-blue-500' : 'border-transparent'}`}
                        >
                            <span className="rounded-full bg-black" style={{width: `${size}px`, height: `${size}px`}}></span>
                        </button>
                    ))}
                </div>
                 <div className="flex flex-col gap-2 items-center">
                    <h3 className="font-bold text-center text-gray-600">أدوات</h3>
                    <button onClick={handleEraserSelect} className={`p-2 rounded-lg transition-all border-2 ${color === ERASER_COLOR ? 'bg-blue-200 border-blue-500' : 'bg-white border-transparent hover:bg-gray-100 active:bg-gray-200 active:scale-95'}`}>
                        <EraserIcon className="w-6 h-6" />
                    </button>
                     <button onClick={clearCanvas} className="p-2 rounded-lg bg-red-500 text-white hover:bg-red-600 active:bg-red-700 active:scale-95 transition-all">
                        <TrashIcon className="w-6 h-6" />
                    </button>
                </div>
            </div>
            <div className="flex-grow bg-white rounded-2xl shadow-lg w-full h-[60vh]">
                 <canvas
                    ref={canvasRef}
                    className="w-full h-full cursor-crosshair rounded-2xl touch-none"
                    onPointerDown={handlePointerDown}
                    onPointerMove={handlePointerMove}
                    onPointerUp={handlePointerUp}
                    onPointerLeave={handlePointerUp}
                 />
            </div>
        </div>
    );
};

export default FreeDrawing;