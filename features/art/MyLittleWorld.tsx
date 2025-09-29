import React, { useState, useRef, useCallback } from 'react';
import { WorldItem, PlacedItem } from '../../types';
import { WORLD_ITEMS, WORLD_ITEM_CATEGORIES } from '../../constants';
import { TrashIcon } from '../../components/Icons';

// State for the item being dragged
interface DragState {
  type: 'new' | 'move';
  item: WorldItem | PlacedItem;
  // Position of the item being dragged
  x: number;
  y: number;
  // Offset from pointer to top-left of the item
  offsetX: number;
  offsetY: number;
}

const MyLittleWorld: React.FC<{ playSound: (type: 'success' | 'click' | 'fail') => void }> = ({ playSound }) => {
  const [placedItems, setPlacedItems] = useState<PlacedItem[]>([]);
  const [activeCategory, setActiveCategory] = useState<keyof typeof WORLD_ITEMS>('nature');
  const [isOverTrash, setIsOverTrash] = useState(false);
  const [dragState, setDragState] = useState<DragState | null>(null);

  const canvasRef = useRef<HTMLDivElement>(null);
  const nextInstanceId = useRef(0);
  const nextZIndex = useRef(0);

  const handlePointerDown = (e: React.PointerEvent, item: WorldItem | PlacedItem, type: 'new' | 'move') => {
    if (e.button !== 0) return; // Only handle left clicks
    playSound('click');
    const target = e.currentTarget as HTMLDivElement;
    target.setPointerCapture(e.pointerId);

    const rect = target.getBoundingClientRect();
    const canvasRect = canvasRef.current?.getBoundingClientRect();
    if (!canvasRect) return;

    const initialX = type === 'move' ? (item as PlacedItem).x : e.clientX - canvasRect.left;
    const initialY = type === 'move' ? (item as PlacedItem).y : e.clientY - canvasRect.top;
    
    setDragState({
      type,
      item,
      x: initialX,
      y: initialY,
      offsetX: e.clientX - rect.left,
      offsetY: e.clientY - rect.top,
    });
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragState) return;

    const canvasRect = canvasRef.current?.getBoundingClientRect();
    if (!canvasRect) return;

    const x = e.clientX - canvasRect.left - dragState.offsetX;
    const y = e.clientY - canvasRect.top - dragState.offsetY;
    
    setDragState(prev => prev ? { ...prev, x, y } : null);
    
    // Check for trash overlap
    const trash = document.getElementById('world-trash-bin');
    if (trash) {
      const trashRect = trash.getBoundingClientRect();
      const isOver = e.clientX >= trashRect.left && e.clientX <= trashRect.right &&
                     e.clientY >= trashRect.top && e.clientY <= trashRect.bottom;
      setIsOverTrash(isOver);
    }
  };

  const handlePointerUp = () => {
    if (!dragState) return;
    
    if (isOverTrash) {
      playSound('click');
      if (dragState.type === 'move') {
        setPlacedItems(prev => prev.filter(p => p.instanceId !== (dragState.item as PlacedItem).instanceId));
      }
    } else {
        const { item, type, x, y } = dragState;
        if (type === 'new') {
            setPlacedItems(prev => [...prev, {
              ...(item as WorldItem),
              instanceId: nextInstanceId.current++,
              x, y, z: nextZIndex.current++,
            }]);
        } else { // type === 'move'
            setPlacedItems(prev => prev.map(p =>
                p.instanceId === (item as PlacedItem).instanceId
                ? { ...p, x, y, z: nextZIndex.current++ }
                : p
            ));
        }
    }
    
    setDragState(null);
    setIsOverTrash(false);
  };
  
  const resetWorld = () => {
    playSound('click');
    setPlacedItems([]);
    nextZIndex.current = 0;
  }

  const draggedItemId = (dragState?.type === 'move') ? (dragState.item as PlacedItem).instanceId : null;
  const visibleItems = placedItems.filter(item => item.instanceId !== draggedItemId);

  return (
    <div className="flex flex-col md:flex-row gap-4 h-[70vh]" onPointerMove={handlePointerMove} onPointerUp={handlePointerUp} onPointerCancel={handlePointerUp}>
      {/* Item Palette */}
      <div className="w-full md:w-48 bg-white/60 p-3 rounded-2xl shadow-lg flex flex-col gap-2">
        <div className="flex flex-row md:flex-col gap-2 overflow-x-auto md:overflow-y-auto pb-2">
            {Object.entries(WORLD_ITEM_CATEGORIES).map(([key, name]) => (
                <button
                    key={key}
                    onClick={() => setActiveCategory(key as keyof typeof WORLD_ITEMS)}
                    className={`p-2 rounded-lg font-bold transition-all text-sm md:text-base ${activeCategory === key ? 'bg-blue-500 text-white' : 'bg-white/50 hover:bg-blue-100 active:bg-blue-200 active:scale-95'}`}
                >
                    {name}
                </button>
            ))}
        </div>
        <div className="flex-grow grid grid-cols-4 md:grid-cols-2 gap-2 p-2 bg-white/30 rounded-lg overflow-y-auto">
          {WORLD_ITEMS[activeCategory].map(item => (
            <div
              key={item.id}
              onPointerDown={e => handlePointerDown(e, item, 'new')}
              className="aspect-square flex items-center justify-center text-4xl cursor-grab bg-white/70 rounded-lg hover:scale-110 hover:bg-yellow-100 transition-transform touch-none active:scale-105 active:bg-yellow-200 active:cursor-grabbing"
            >
              {item.emoji}
            </div>
          ))}
        </div>
        <button onClick={resetWorld} className="p-2 rounded-lg bg-red-500 text-white font-bold hover:bg-red-600 active:bg-red-700 active:scale-95 transition-all flex items-center justify-center gap-2">
            <TrashIcon className="w-5 h-5"/>
            <span>إعادة</span>
        </button>
      </div>

      {/* Canvas Area */}
      <div ref={canvasRef} className="relative flex-grow h-full bg-gradient-to-b from-sky-300 to-green-400 rounded-2xl shadow-inner overflow-hidden">
        {/* Render placed items */}
        {visibleItems.map(item => (
          <div
            key={item.instanceId}
            onPointerDown={e => handlePointerDown(e, item, 'move')}
            className="absolute text-5xl cursor-grab touch-none transition-transform hover:scale-110 hover:drop-shadow-md active:cursor-grabbing"
            style={{ 
                left: `${item.x}px`, 
                top: `${item.y}px`, 
                zIndex: item.z, 
            }}
          >
            {item.emoji}
          </div>
        ))}
        {/* Render the item being dragged */}
        {dragState && (
           <div
            className="absolute text-5xl cursor-grabbing pointer-events-none touch-none scale-110 drop-shadow-xl opacity-75"
            style={{
                left: `${dragState.x}px`,
                top: `${dragState.y}px`,
                zIndex: 1000,
            }}
           >
            {dragState.item.emoji}
           </div>
        )}

        {/* Trash Bin */}
        <div id="world-trash-bin" className={`absolute bottom-4 right-4 p-4 rounded-full transition-all duration-300 ${isOverTrash ? 'bg-red-500 scale-125' : 'bg-black/40'}`}>
            <TrashIcon className="w-8 h-8 text-white"/>
        </div>
      </div>
    </div>
  );
};

export default MyLittleWorld;