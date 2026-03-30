import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Play, RotateCcw, Trophy } from 'lucide-react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const GAME_SPEED = 100;

type Point = { x: number; y: number };

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 15, y: 5 });
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  
  const directionRef = useRef(direction);
  directionRef.current = direction;

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // eslint-disable-next-line no-loop-func
      if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setFood(generateFood(INITIAL_SNAKE));
    setGameOver(false);
    setScore(0);
    setIsPaused(false);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (gameOver) return;
      
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }

      if (e.key === ' ') {
        setIsPaused(p => !p);
        return;
      }

      const { x, y } = directionRef.current;
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (y !== 1) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (y !== -1) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (x !== 1) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (x !== -1) setDirection({ x: 1, y: 0 });
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown, { passive: false });
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameOver]);

  useEffect(() => {
    if (isPaused || gameOver) return;

    const moveSnake = () => {
      setSnake(prevSnake => {
        const head = prevSnake[0];
        const newHead = {
          x: head.x + directionRef.current.x,
          y: head.y + directionRef.current.y,
        };

        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE
        ) {
          setGameOver(true);
          return prevSnake;
        }

        if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          setGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => {
            const newScore = s + 1;
            if (newScore > highScore) setHighScore(newScore);
            return newScore;
          });
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const intervalId = setInterval(moveSnake, GAME_SPEED);
    return () => clearInterval(intervalId);
  }, [isPaused, gameOver, food, generateFood, highScore]);

  return (
    <div className="flex flex-col items-center w-full font-digital">
      <div className="flex justify-between w-full max-w-[400px] mb-4 px-2">
        <div className="flex items-center gap-2 text-[#00FFFF] text-2xl">
          <span>FRAGMENTS:</span>
          <span className="font-bold">{score.toString().padStart(4, '0')}</span>
        </div>
        <div className="flex items-center gap-2 text-[#FF00FF] text-2xl">
          <Trophy size={20} className="text-[#FF00FF]" />
          <span className="font-bold">{highScore.toString().padStart(4, '0')}</span>
        </div>
      </div>

      <div className="relative bg-[#020202] p-2 border-4 border-[#00FFFF] shadow-[8px_8px_0px_#FF00FF]">
        <div 
          className="grid bg-[#0a0a0a] border border-[#111] overflow-hidden"
          style={{ 
            gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))`,
            width: 'min(100vw - 2rem, 400px)',
            height: 'min(100vw - 2rem, 400px)'
          }}
        >
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
            const x = i % GRID_SIZE;
            const y = Math.floor(i / GRID_SIZE);
            const isSnakeHead = snake[0].x === x && snake[0].y === y;
            const isSnakeBody = snake.some((segment, idx) => idx !== 0 && segment.x === x && segment.y === y);
            const isFood = food.x === x && food.y === y;

            return (
              <div
                key={i}
                className={`w-full h-full ${
                  isSnakeHead
                    ? 'bg-[#00FFFF] shadow-[0_0_10px_#00FFFF] z-10'
                    : isSnakeBody
                    ? 'bg-[#00FFFF] opacity-80'
                    : isFood
                    ? 'bg-[#FF00FF] shadow-[0_0_15px_#FF00FF] animate-pulse'
                    : 'bg-transparent'
                }`}
              />
            );
          })}
        </div>

        {(isPaused || gameOver) && (
          <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center z-20 backdrop-grayscale">
            {gameOver ? (
              <>
                <h2 className="text-5xl font-black text-[#FF00FF] mb-2 animate-pulse tracking-widest">CRITICAL_FAIL</h2>
                <p className="text-[#00FFFF] mb-6 text-2xl">FRAGMENTS_RECOVERED: {score}</p>
                <button 
                  onClick={resetGame}
                  className="btn-glitch flex items-center gap-2 px-6 py-3 text-2xl cursor-pointer"
                >
                  <RotateCcw size={24} />
                  REBOOT_SEQUENCE
                </button>
              </>
            ) : (
              <>
                <h2 className="text-4xl font-black text-[#00FFFF] mb-6 tracking-widest animate-pulse">AWAITING_INPUT...</h2>
                <button 
                  onClick={() => setIsPaused(false)}
                  className="btn-glitch flex items-center gap-2 px-8 py-4 text-3xl cursor-pointer"
                >
                  <Play size={28} fill="currentColor" />
                  EXECUTE
                </button>
                <p className="mt-6 text-[#FF00FF] text-xl">WASD / ARROWS TO NAVIGATE</p>
                <p className="mt-1 text-[#00FFFF] text-lg opacity-70">SPACE TO HALT</p>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
