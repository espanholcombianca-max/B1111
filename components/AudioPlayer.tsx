
import React, { useRef } from 'react';
import { Volume2 } from 'lucide-react';

interface AudioPlayerProps {
  url: string;
  size?: number;
}

const AudioPlayer: React.FC<AudioPlayerProps> = ({ url, size = 24 }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const play = () => {
    if (audioRef.current) {
      // Forçar recarregamento do elemento áudio para garantir que o novo src (se alterado) seja lido
      audioRef.current.load();
      audioRef.current.currentTime = 0;
      const playPromise = audioRef.current.play();
      
      if (playPromise !== undefined) {
        playPromise.catch(e => {
          console.error(`Erro ao reproduzir: ${url}. Certifique-se de que o arquivo existe na pasta public/audio/.`, e);
        });
      }
    }
  };

  return (
    <div className="inline-flex items-center">
      <audio 
        ref={audioRef} 
        src={url} 
        preload="auto" 
      />
      <button 
        onClick={play}
        className="p-2 bg-gray-100 rounded-full hover:bg-[#0b5394] hover:text-white transition-all transform active:scale-95"
        title="Ouvir áudio"
      >
        <Volume2 size={size} />
      </button>
    </div>
  );
};

export default AudioPlayer;
