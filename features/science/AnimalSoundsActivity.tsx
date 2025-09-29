import React, { useState, useCallback, useRef } from 'react';
import { ANIMAL_SOUNDS_DATA } from '../../constants';
import { AnimalSound } from '../../types';

interface AnimalSoundsActivityProps {
  playSound: (type: 'success' | 'click' | 'fail') => void;
}

const AnimalSoundsActivity: React.FC<AnimalSoundsActivityProps> = ({ playSound: playGenericSound }) => {
  const [selectedAnimal, setSelectedAnimal] = useState<AnimalSound | null>(null);
  const [loadingSound, setLoadingSound] = useState<string | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const audioBuffersCache = useRef(new Map<string, AudioBuffer>());

  const playDecodedSound = (buffer: AudioBuffer, audioCtx: AudioContext) => {
    const source = audioCtx.createBufferSource();
    source.buffer = buffer;
    source.connect(audioCtx.destination);
    source.start(0);
  };

  const playAnimalSound = useCallback(async (animal: AnimalSound) => {
    if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') {
      try {
        audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      } catch (e) {
        console.error("Web Audio API is not supported in this browser");
        playGenericSound('fail');
        return;
      }
    }

    const audioCtx = audioCtxRef.current;
    if (audioCtx.state === 'suspended') {
      await audioCtx.resume();
    }
    
    // Check cache first
    const cachedBuffer = audioBuffersCache.current.get(animal.soundUrl);
    if (cachedBuffer) {
      playDecodedSound(cachedBuffer, audioCtx);
      return;
    }
    
    // If not in cache, fetch, decode, cache, and play
    setLoadingSound(animal.id);
    try {
        const response = await fetch(animal.soundUrl);
        const arrayBuffer = await response.arrayBuffer();
        const decodedBuffer = await audioCtx.decodeAudioData(arrayBuffer);
        
        audioBuffersCache.current.set(animal.soundUrl, decodedBuffer);
        playDecodedSound(decodedBuffer, audioCtx);
    } catch (error) {
        console.error(`Failed to load or play sound for ${animal.name}:`, error);
        playGenericSound('fail');
    } finally {
        setLoadingSound(null);
    }
  }, [playGenericSound]);

  const handleAnimalClick = (animal: AnimalSound) => {
    playGenericSound('click');
    setSelectedAnimal(animal);
    playAnimalSound(animal);
  };

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="w-full h-24 bg-white/60 rounded-xl shadow-inner flex justify-center items-center">
        {selectedAnimal ? (
          <div className="flex items-center gap-4 animate-popup">
            <span className="text-6xl">{selectedAnimal.emoji}</span>
            <span className="text-4xl font-bold text-blue-800">{selectedAnimal.name}</span>
          </div>
        ) : (
          <p className="text-2xl text-gray-600">اختر حيوانًا لتسمع صوته!</p>
        )}
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {ANIMAL_SOUNDS_DATA.map((animal) => (
          <button
            key={animal.id}
            onClick={() => handleAnimalClick(animal)}
            disabled={loadingSound === animal.id}
            className={`w-32 h-32 md:w-40 md:h-40 bg-white rounded-2xl shadow-lg flex flex-col justify-center items-center p-2 transition-all duration-200 transform hover:scale-110 active:scale-105 active:brightness-95 focus:outline-none focus:ring-4 focus:ring-yellow-400 disabled:cursor-wait
            ${selectedAnimal?.id === animal.id ? 'ring-4 ring-blue-500 scale-105' : ''}
            ${loadingSound === animal.id ? 'animate-pulse' : ''}`}
          >
            <span className="text-6xl md:text-7xl">{animal.emoji}</span>
            <span className="text-md md:text-lg font-bold text-gray-700 mt-1 text-center">{animal.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default AnimalSoundsActivity;