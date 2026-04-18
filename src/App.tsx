/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  const [score, setScore] = useState(0);

  return (
    <div id="app-container" className="min-h-screen flex flex-col items-center justify-center p-4 bg-[#0a0a0a]">
      <header id="app-header" className="mb-8 text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-[#f0f] glitch-text tracking-widest uppercase">
          Snake_Arcade_v1.0
        </h1>
        <div id="score-display" className="mt-4 text-xl text-[#0ff]">SCORE: {score.toString().padStart(6, '0')}</div>
      </header>

      <main id="app-main" className="flex flex-col gap-8 w-full items-center">
        <SnakeGame onScoreUpdate={setScore} />
        <MusicPlayer />
      </main>

      <footer id="app-footer" className="mt-8 text-[10px] text-gray-500">
        SYSTEM_STATUS: ONLINE // NEON_CORE_ACTIVE
      </footer>
    </div>
  );
}
