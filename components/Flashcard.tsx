
import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Volume2 } from 'lucide-react';
import { FlashcardData } from '../types';

interface FlashcardProps {
  cards: FlashcardData[];
}

const Flashcard: React.FC<FlashcardProps> = ({ cards }) => {
  const [index, setIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const card = cards[index];
  const totalCards = cards.length;
  const currentCounter = `${index + 1}/${totalCards}`;

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.load();
    }
  }, [index, card.audioUrl]);

  const playAudio = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(e => {
          console.error(`Erro ao reproduzir flashcard: ${card.audioUrl}. Verifique o arquivo local.`, e);
        });
      }
    }
  };

  const handleFlip = () => {
    const nextFlipped = !isFlipped;
    setIsFlipped(nextFlipped);
    if (nextFlipped) {
      setTimeout(playAudio, 300);
    }
  };

  const next = () => {
    setIsFlipped(false);
    setIndex((prev) => (prev + 1) % cards.length);
  };

  const prev = () => {
    setIsFlipped(false);
    setIndex((prev) => (prev - 1 + cards.length) % cards.length);
  };

  return (
    <div className="flex flex-col items-center py-12">
      <audio 
        ref={audioRef} 
        src={card.audioUrl} 
        preload="auto" 
      />
      
      <div className="flex items-center justify-center w-full max-w-2xl space-x-6">
        <button 
          onClick={prev}
          className="p-3 rounded-full hover:bg-gray-100 text-[#0b5394] transition-colors"
          aria-label="Anterior"
        >
          <ChevronLeft size={32} />
        </button>

        <div className="relative w-full aspect-[16/9] perspective-1000">
          <div 
            className={`w-full h-full relative transition-transform duration-700 transform-style-3d cursor-pointer rounded-2xl shadow-xl ${isFlipped ? 'rotate-y-180' : ''}`}
            onClick={handleFlip}
          >
            {/* Front */}
            <div className="absolute inset-0 backface-hidden bg-white border-2 border-gray-50 rounded-2xl flex items-center justify-center p-8 text-center">
              <span className="absolute top-4 right-6 text-[14px] font-lora text-gray-400 font-medium">
                {currentCounter}
              </span>
              <p className="text-[17px] font-lora text-[#000000]">{card.front}</p>
            </div>

            {/* Back */}
            <div className="absolute inset-0 backface-hidden rotate-y-180 bg-blue-50 border-2 border-[#0b539433] rounded-2xl flex flex-col items-center justify-center p-8 text-center space-y-4">
              <span className="absolute top-4 right-6 text-[14px] font-lora text-[#0b539466] font-medium">
                {currentCounter}
              </span>
              <p className="text-[15px] font-lora text-[#000000]">{card.back}</p>
              
              <button 
                onClick={(e) => { e.stopPropagation(); playAudio(); }}
                className="p-3 bg-white rounded-full shadow-sm hover:shadow-md text-[#0b5394] transition-shadow"
                title="Reproduzir áudio"
              >
                <Volume2 size={24} />
              </button>
              
              <p className="text-[15px] font-lora text-[#0b5394] font-medium">{card.portuguese}</p>
            </div>
          </div>
        </div>

        <button 
          onClick={next}
          className="p-3 rounded-full hover:bg-gray-100 text-[#0b5394] transition-colors"
          aria-label="Próximo"
        >
          <ChevronRight size={32} />
        </button>
      </div>

      <button
        onClick={handleFlip}
        className="mt-10 px-10 py-3 bg-[#0b5394] text-white rounded-full font-bold shadow-md hover:bg-[#094175] transition-all transform hover:scale-105"
      >
        Dar la vuelta
      </button>
    </div>
  );
};

export default Flashcard;
