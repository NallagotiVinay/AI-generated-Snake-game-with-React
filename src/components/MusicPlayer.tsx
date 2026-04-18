import { useState } from 'react';
import { Play, Pause, SkipForward, SkipBack } from 'lucide-react';

const TRACKS = [
  { title: 'CYBER_PULSE.wav', artist: 'NEON_OS' },
  { title: 'GLITCH_DREAM.dat', artist: 'X_CORP' },
  { title: 'VOID_SIGNAL.mp3', artist: 'SYNTH_LTD' }
];

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState(0);

  const togglePlay = () => setIsPlaying(!isPlaying);
  const skip = (dir: number) => {
    setCurrentTrack((prev) => (prev + dir + TRACKS.length) % TRACKS.length);
  };

  return (
    <div id="music-player-container" className="border border-[#f0f] bg-[#111] p-4 w-full max-w-md shadow-[0_0_10px_#f0f]">
      <div id="player-content" className="flex flex-col items-center">
        <h3 id="player-status" className="glitch-text text-sm mb-1 text-[#f0f] font-bold">STREAMING SOURCE</h3>
        <p id="track-title" className="text-xl font-bold">{TRACKS[currentTrack].title}</p>
        <p id="track-artist" className="text-xs text-[#0ff]/70 mb-4">{TRACKS[currentTrack].artist}</p>
        
        <div id="player-controls" className="flex items-center gap-6">
          <button id="skip-back-btn" onClick={() => skip(-1)} className="text-[#0ff] hover:text-[#f0f]"><SkipBack size={24} /></button>
          <button id="play-pause-btn" onClick={togglePlay} className="p-3 bg-[#0ff] text-black rounded-full hover:bg-[#f0f] transition">
            {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" />}
          </button>
          <button id="skip-forward-btn" onClick={() => skip(1)} className="text-[#0ff] hover:text-[#f0f]"><SkipForward size={24} /></button>
        </div>
      </div>
    </div>
  );
}
