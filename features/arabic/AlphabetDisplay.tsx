import React from 'react';
import { ARABIC_ALPHABET } from '../../constants';
import { Letter } from '../../types';

interface AlphabetDisplayProps {
   playSound: (type: 'success' | 'click' | 'fail') => void;
}

const LetterCard: React.FC<{ letter: Letter; onClick: () => void }> = ({ letter, onClick }) => (
  <div 
    onClick={onClick}
    className="bg-white rounded-2xl shadow-lg p-4 flex flex-col items-center justify-between cursor-pointer transition-transform transform hover:scale-110 hover:bg-yellow-100 active:scale-105 active:brightness-95"
  >
    <span className="text-8xl font-bold text-blue-600">{letter.char}</span>
    <span className="text-6xl my-3">{letter.emoji}</span>
    <span className="text-2xl font-semibold text-gray-700">{letter.name}</span>
  </div>
);

const AlphabetDisplay: React.FC<AlphabetDisplayProps> = ({ playSound }) => {

  const handleLetterClick = (letter: Letter) => {
    playSound('click');
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(letter.name);
      utterance.lang = 'ar-SA';
      utterance.rate = 0.8;
      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.error("Speech synthesis is not supported.", e);
    }
  };

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
      {ARABIC_ALPHABET.map((letter) => (
        <LetterCard key={letter.char} letter={letter} onClick={() => handleLetterClick(letter)} />
      ))}
    </div>
  );
};

export default AlphabetDisplay;