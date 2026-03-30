import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#020202] text-[#00FFFF] flex flex-col items-center justify-center p-4 font-digital selection:bg-[#FF00FF] selection:text-black relative overflow-hidden">
      <div className="scanlines"></div>
      <div className="crt-flicker"></div>
      
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#FF00FF]/10 via-transparent to-transparent -z-10 tear"></div>
      
      <header className="mb-8 text-center mt-8 lg:mt-0 z-10">
        <div className="glitch-wrapper">
          <h1 className="glitch-text" data-text="SYS.SNAKE_PROTOCOL">
            SYS.SNAKE_PROTOCOL
          </h1>
        </div>
        <p className="text-[#FF00FF] tracking-widest text-2xl mt-2 uppercase animate-pulse">
          [ STATUS: ONLINE // AUDIO_LINK: ESTABLISHED ]
        </p>
      </header>

      <div className="flex flex-col lg:flex-row gap-8 w-full max-w-6xl items-center lg:items-start justify-center pb-12 z-10">
        <div className="flex-1 w-full max-w-2xl flex justify-center">
          <SnakeGame />
        </div>
        
        <div className="w-full lg:w-80 shrink-0">
          <MusicPlayer />
        </div>
      </div>
    </div>
  );
}
