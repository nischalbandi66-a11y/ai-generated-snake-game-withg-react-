import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Terminal } from 'lucide-react';

const TRACKS = [
  {
    id: 1,
    title: "DATA_STREAM_01",
    artist: "AI_SYNTH_CORE",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=400&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "NEURAL_LINK_ERR",
    artist: "GHOST_IN_MACHINE",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    cover: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=400&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "OVERRIDE_SEQ",
    artist: "ALGORITHM_BEATS",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    cover: "https://images.unsplash.com/photo-1557672172-298e090bd0f1?q=80&w=400&auto=format&fit=crop"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  
  const audioRef = useRef<HTMLAudioElement>(null);
  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(() => setIsPlaying(false));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  
  const playNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };
  
  const playPrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (audioRef.current) {
      const bounds = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - bounds.left;
      const percentage = x / bounds.width;
      audioRef.current.currentTime = percentage * audioRef.current.duration;
      setProgress(percentage * 100);
    }
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <div className="bg-[#020202] border-4 border-[#FF00FF] p-6 shadow-[8px_8px_0px_#00FFFF] w-full font-digital relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-[#00FFFF] animate-pulse"></div>
      
      <audio 
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={playNext}
      />
      
      <div className="flex items-center gap-3 mb-6 border-b-2 border-[#00FFFF] pb-2">
        <Terminal className="text-[#00FFFF]" size={24} />
        <h3 className="text-[#00FFFF] font-bold tracking-widest uppercase text-2xl">
          AUDIO_STREAM_ACTIVE
        </h3>
      </div>

      <div className="relative group overflow-hidden mb-6 aspect-square max-w-[200px] mx-auto border-2 border-[#00FFFF] shadow-[4px_4px_0px_#FF00FF]">
        <div className={`absolute inset-0 bg-[#FF00FF]/30 mix-blend-overlay z-10 ${isPlaying ? 'animate-pulse' : ''}`}></div>
        <img 
          src={currentTrack.cover} 
          alt={currentTrack.title}
          className={`w-full h-full object-cover transition-transform duration-75 ${isPlaying ? 'scale-110 filter contrast-150 saturate-200 hue-rotate-90' : 'scale-100 grayscale'}`}
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="text-center mb-6">
        <h4 className="text-3xl font-bold text-[#FF00FF] truncate">
          {currentTrack.title}
        </h4>
        <p className="text-[#00FFFF] text-xl mt-1 truncate">
          &gt; {currentTrack.artist}
        </p>
      </div>

      {/* Progress Bar */}
      <div 
        className="h-4 bg-[#111] border border-[#00FFFF] mb-6 cursor-pointer relative"
        onClick={handleProgressClick}
      >
        <div 
          className="absolute top-0 left-0 h-full bg-[#FF00FF] transition-all duration-100 ease-linear"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        <button 
          onClick={toggleMute}
          className="p-2 text-[#00FFFF] hover:text-[#FF00FF] transition-colors cursor-pointer"
        >
          {isMuted ? <VolumeX size={28} /> : <Volume2 size={28} />}
        </button>

        <div className="flex items-center gap-4">
          <button 
            onClick={playPrev}
            className="p-2 text-[#00FFFF] hover:text-[#FF00FF] transition-colors cursor-pointer"
          >
            <SkipBack size={32} />
          </button>
          
          <button 
            onClick={togglePlay}
            className="btn-glitch w-16 h-16 flex items-center justify-center cursor-pointer"
          >
            {isPlaying ? <Pause size={32} fill="currentColor" /> : <Play size={32} className="ml-1" fill="currentColor" />}
          </button>
          
          <button 
            onClick={playNext}
            className="p-2 text-[#00FFFF] hover:text-[#FF00FF] transition-colors cursor-pointer"
          >
            <SkipForward size={32} />
          </button>
        </div>

        <div className="w-11"></div> {/* Spacer for balance */}
      </div>
    </div>
  );
}
