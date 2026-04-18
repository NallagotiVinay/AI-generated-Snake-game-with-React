import { useState, useEffect, useCallback, useRef } from 'react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };

export default function SnakeGame({ onScoreUpdate }: { onScoreUpdate: (score: number) => void }) {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [running, setRunning] = useState(false);
  const gameInterval = useRef<number>();

  const resetGame = useCallback(() => {
    setSnake(INITIAL_SNAKE);
    setFood({ x: 5, y: 5 });
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setGameOver(false);
    onScoreUpdate(0);
    setRunning(true);
  }, [onScoreUpdate]);

  const moveSnake = useCallback(() => {
    setSnake((prev) => {
      const nextSnake = [...prev];
      const head = { ...nextSnake[0], x: nextSnake[0].x + direction.x, y: nextSnake[0].y + direction.y };

      // Wall collision
      if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
        setRunning(false);
        setGameOver(true);
        return prev;
      }

      // Self collision
      for (let i = 1; i < nextSnake.length; i++) {
        if (nextSnake[i].x === head.x && nextSnake[i].y === head.y) {
          setRunning(false);
          setGameOver(true);
          return prev;
        }
      }

      nextSnake.unshift(head);

      // Eat food
      if (head.x === food.x && head.y === food.y) {
        setFood({ x: Math.floor(Math.random() * GRID_SIZE), y: Math.floor(Math.random() * GRID_SIZE) });
        setScore((s) => s + 10);
        onScoreUpdate(score + 10);
      } else {
        nextSnake.pop();
      }

      return nextSnake;
    });
  }, [direction, food, score, onScoreUpdate]);

  useEffect(() => {
    if (!running) return;
    gameInterval.current = window.setInterval(moveSnake, 150);
    return () => clearInterval(gameInterval.current);
  }, [running, moveSnake]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction.y === 0) setDirection({ x: 0, y: -1 }); break;
        case 'ArrowDown': if (direction.y === 0) setDirection({ x: 0, y: 1 }); break;
        case 'ArrowLeft': if (direction.x === 0) setDirection({ x: -1, y: 0 }); break;
        case 'ArrowRight': if (direction.x === 0) setDirection({ x: 1, y: 0 }); break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  return (
    <div id="snake-game-container" className="relative w-full max-w-md aspect-square border-2 border-[#f0f] shadow-[0_0_15px_#f0f] bg-black p-1 grid mt-4" style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)` }}>
      {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
        const x = i % GRID_SIZE;
        const y = Math.floor(i / GRID_SIZE);
        const isSnake = snake.some((s) => s.x === x && s.y === y);
        const isFood = food.x === x && food.y === y;
        return (
          <div key={i} id={`grid-cell-${i}`} className={`w-full h-full ${isSnake ? 'bg-[#0ff] shadow-[0_0_5px_#0ff]' : isFood ? 'bg-[#f0f] shadow-[0_0_5px_#f0f] rounded-full' : ''}`} />
        );
      })}
      {(gameOver || !running) && (
        <div id="game-overlay" className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm z-10">
          <h2 id="game-status" className="text-2xl font-bold glitch-text text-[#f0f] mb-4">{gameOver ? 'GAME OVER' : 'READY TO GLITCH?'}</h2>
          <button id="game-action-button" onClick={resetGame} className="px-4 py-2 border border-[#0ff] text-[#0ff] hover:bg-[#0ff] hover:text-black transition">
            {gameOver ? 'RETRY' : 'START'}
          </button>
        </div>
      )}
    </div>
  );
}
