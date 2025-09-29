import React, { useState, useRef, PointerEvent } from 'react';
import { TrashIcon, CircleIcon, SquareIcon, TriangleIcon, RectangleIcon, StarIcon, HeartIcon } from '../../components/Icons';

interface SculptureCreatorProps {
    playSound: (type: 'success' | 'click' | 'fail') => void;
}

interface SculptureShape {
    id: string;
    component: React.FC<{ className?: string, style?: React.CSSProperties }>;
}

interface PlacedShape {
    instanceId: number;
    shapeId: string;
    color: string;
    x: number;
    y: number;
    size: number;
    z: number;
}

interface DragState {
    type: 'new' | 'move';
    item: PlacedShape | { shapeId: string; color: string; size: number };
    x: number;
    y: number;
    offsetX: number;
    offsetY: number;
}

const SHAPES: SculptureShape[] = [
    { id: 'square', component: SquareIcon },
    { id: 'circle', component: CircleIcon },
    { id: 'triangle', component: TriangleIcon },
    { id: 'rectangle', component: RectangleIcon },
    { id: 'star', component: StarIcon },
    { id: 'heart', component: HeartIcon },
];

const PALETTE_COLORS = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#8b5cf6', '#ec4899'];
const DEFAULT_SHAPE_SIZE = 80;

const SculptureCreator: React.FC<SculptureCreatorProps> = ({ playSound }) => {
    const [placedShapes, setPlacedShapes] = useState<PlacedShape[]>([]);
    const [selectedColor, setSelectedColor] = useState<string>(PALETTE_COLORS[0]);
    const [dragState, setDragState] = useState<DragState | null>(null);
    const [isOverTrash, setIsOverTrash] = useState(false);

    const canvasRef = useRef<HTMLDivElement>(null);
    const nextInstanceId = useRef(0);
    const nextZIndex = useRef(0);

    const handlePointerDown = (e: PointerEvent<HTMLDivElement>, item: SculptureShape | PlacedShape, type: 'new' | 'move') => {
        if (e.button !== 0) return;
        playSound('click');
        const target = e.currentTarget;
        target.setPointerCapture(e.pointerId);

        const rect = target.getBoundingClientRect();
        const canvasRect = canvasRef.current?.getBoundingClientRect();
        if (!canvasRect) return;
        
        const itemToDrag = type === 'new' 
            ? { shapeId: (item as SculptureShape).id, color: selectedColor, size: DEFAULT_SHAPE_SIZE }
            : item as PlacedShape;

        setDragState({
            type,
            item: itemToDrag,
            x: e.clientX - canvasRect.left - (rect.width / 2),
            y: e.clientY - canvasRect.top - (rect.height / 2),
            offsetX: e.clientX - rect.left,
            offsetY: e.clientY - rect.top,
        });
    };

    const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
        if (!dragState) return;
        const canvasRect = canvasRef.current?.getBoundingClientRect();
        if (!canvasRect) return;

        const x = e.clientX - canvasRect.left - dragState.offsetX;
        const y = e.clientY - canvasRect.top - dragState.offsetY;
        setDragState(prev => prev ? { ...prev, x, y } : null);
        
        const trash = document.getElementById('sculpture-trash-bin');
        if (trash) {
            const trashRect = trash.getBoundingClientRect();
            setIsOverTrash(
                e.clientX >= trashRect.left && e.clientX <= trashRect.right &&
                e.clientY >= trashRect.top && e.clientY <= trashRect.bottom
            );
        }
    };

    const handlePointerUp = () => {
        if (!dragState) return;
        if (isOverTrash) {
            playSound('click');
            if (dragState.type === 'move') {
                setPlacedShapes(prev => prev.filter(p => p.instanceId !== (dragState.item as PlacedShape).instanceId));
            }
        } else {
            const { item, type, x, y } = dragState;
            const canvasRect = canvasRef.current?.getBoundingClientRect();
            if (canvasRect && x > -50 && y > -50 && x < canvasRect.width && y < canvasRect.height) { // Check if it's within bounds
                if (type === 'new') {
                    setPlacedShapes(prev => [...prev, {
                        ...item as { shapeId: string; color: string; size: number },
                        instanceId: nextInstanceId.current++,
                        x, y, z: nextZIndex.current++,
                    }]);
                } else {
                    setPlacedShapes(prev => prev.map(p =>
                        p.instanceId === (item as PlacedShape).instanceId ? { ...p, x, y, z: nextZIndex.current++ } : p
                    ));
                }
            }
        }
        setDragState(null);
        setIsOverTrash(false);
    };

    const resetWorld = () => {
        playSound('click');
        setPlacedShapes([]);
        nextZIndex.current = 0;
    };

    const draggedItemId = (dragState?.type === 'move') ? (dragState.item as PlacedShape).instanceId : null;
    const visibleShapes = placedShapes.filter(item => item.instanceId !== draggedItemId);

    const getShapeInfo = (item: PlacedShape | { shapeId: string }) => SHAPES.find(s => s.id === item.shapeId);

    return (
        <div className="flex flex-col md:flex-row gap-4 h-[70vh]" onPointerMove={handlePointerMove} onPointerUp={handlePointerUp} onPointerCancel={handlePointerUp}>
            <div className="w-full md:w-52 bg-white/60 p-3 rounded-2xl shadow-lg flex flex-col gap-4">
                <div>
                    <h3 className="font-bold text-center text-gray-600 mb-2">الألوان</h3>
                    <div className="grid grid-cols-4 md:grid-cols-3 gap-2">
                        {PALETTE_COLORS.map(color => (
                            <button key={color} onClick={() => { playSound('click'); setSelectedColor(color); }}
                                className={`w-10 h-10 rounded-full transition-transform transform hover:scale-110 active:scale-100 shadow-sm border-4 ${selectedColor === color ? 'border-blue-500 scale-110' : 'border-white'}`}
                                style={{ backgroundColor: color }} aria-label={`Color ${color}`}
                            />
                        ))}
                    </div>
                </div>
                <div className="flex-grow">
                    <h3 className="font-bold text-center text-gray-600 mb-2">الأشكال</h3>
                    <div className="grid grid-cols-3 md:grid-cols-2 gap-2 p-2 bg-white/30 rounded-lg">
                        {SHAPES.map(shape => {
                            const ShapeComponent = shape.component;
                            return (
                                <div key={shape.id} onPointerDown={e => handlePointerDown(e, shape, 'new')}
                                    className="aspect-square flex items-center justify-center p-1 cursor-grab bg-white/70 rounded-lg hover:scale-110 hover:bg-yellow-100 transition-transform touch-none active:scale-105 active:bg-yellow-200 active:cursor-grabbing">
                                    <ShapeComponent className="w-full h-full" style={{ color: selectedColor }} />
                                </div>
                            );
                        })}
                    </div>
                </div>
                <button onClick={resetWorld} className="p-2 rounded-lg bg-red-500 text-white font-bold hover:bg-red-600 active:bg-red-700 active:scale-95 transition-all flex items-center justify-center gap-2">
                    <TrashIcon className="w-5 h-5" /><span>إعادة</span>
                </button>
            </div>

            <div ref={canvasRef} className="relative flex-grow h-full bg-gradient-to-b from-sky-100 to-amber-100 rounded-2xl shadow-inner overflow-hidden">
                {visibleShapes.map(item => {
                    const info = getShapeInfo(item);
                    if (!info) return null;
                    const Component = info.component;
                    return (
                        <div key={item.instanceId} onPointerDown={e => handlePointerDown(e, item, 'move')}
                            className="absolute cursor-grab touch-none transition-transform hover:scale-105 hover:drop-shadow-md active:cursor-grabbing"
                            style={{ left: `${item.x}px`, top: `${item.y}px`, zIndex: item.z, width: `${item.size}px`, height: `${item.size}px` }}>
                            <Component className="w-full h-full" style={{ color: item.color }} />
                        </div>
                    );
                })}
                {dragState && (() => {
                    const info = getShapeInfo(dragState.type === 'new' ? (dragState.item as { shapeId: string }) : (dragState.item as PlacedShape));
                    if (!info) return null;
                    const Component = info.component;
                    const item = dragState.item as any;
                    return (
                        <div className="absolute cursor-grabbing pointer-events-none touch-none scale-105 drop-shadow-xl opacity-80"
                            style={{ left: `${dragState.x}px`, top: `${dragState.y}px`, zIndex: 1000, width: `${item.size}px`, height: `${item.size}px` }}>
                            <Component className="w-full h-full" style={{ color: item.color }} />
                        </div>
                    );
                })()}
                <div id="sculpture-trash-bin" className={`absolute bottom-4 right-4 p-4 rounded-full transition-all duration-300 ${isOverTrash ? 'bg-red-500 scale-125' : 'bg-black/40'}`}>
                    <TrashIcon className="w-8 h-8 text-white" />
                </div>
            </div>
        </div>
    );
};

export default SculptureCreator;