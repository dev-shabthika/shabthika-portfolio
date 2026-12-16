import { Pause, Play, RotateCcw } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';

type Point = { x: number; y: number };
type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

const GRID_SIZE = 14;
const INITIAL_SNAKE: Point[] = [
  { x: 6, y: 7 },
  { x: 5, y: 7 },
  { x: 4, y: 7 },
];

function spawnFood(snake: Point[]): Point {
  const occupied = new Set(snake.map((p) => `${p.x},${p.y}`));
  const candidates: Point[] = [];
  for (let x = 0; x < GRID_SIZE; x++) {
    for (let y = 0; y < GRID_SIZE; y++) {
      if (!occupied.has(`${x},${y}`)) {
        candidates.push({ x, y });
      }
    }
  }
  if (candidates.length === 0) return { x: 0, y: 0 };
  return candidates[Math.floor(Math.random() * candidates.length)];
}

export default function InteractiveSnakeDemo() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>({ x: 10, y: 7 });
  const [isRunning, setIsRunning] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);

  const directionRef = useRef<Direction>('RIGHT');
  const nextDirectionRef = useRef<Direction>('RIGHT');

  const resetGame = useCallback(() => {
    setSnake(INITIAL_SNAKE);
    setFood({ x: 10, y: 7 });
    directionRef.current = 'RIGHT';
    nextDirectionRef.current = 'RIGHT';
    setScore(0);
    setGameOver(false);
    setIsRunning(true);
  }, []);

  const changeDirection = useCallback((dir: Direction) => {
    const current = directionRef.current;
    if (
      (dir === 'UP' && current === 'DOWN') ||
      (dir === 'DOWN' && current === 'UP') ||
      (dir === 'LEFT' && current === 'RIGHT') ||
      (dir === 'RIGHT' && current === 'LEFT')
    ) {
      return;
    }
    nextDirectionRef.current = dir;
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isRunning) return;
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        e.preventDefault();
      }
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') changeDirection('UP');
      if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') changeDirection('DOWN');
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') changeDirection('LEFT');
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') changeDirection('RIGHT');
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isRunning, changeDirection]);

  useEffect(() => {
    if (!isRunning || gameOver) return;

    const interval = window.setInterval(() => {
      setSnake((prevSnake) => {
        const dir = nextDirectionRef.current;
        directionRef.current = dir;

        const head = prevSnake[0];
        const nextHead: Point = {
          x: head.x + (dir === 'RIGHT' ? 1 : dir === 'LEFT' ? -1 : 0),
          y: head.y + (dir === 'DOWN' ? 1 : dir === 'UP' ? -1 : 0),
        };

        const hitsWall =
          nextHead.x < 0 ||
          nextHead.x >= GRID_SIZE ||
          nextHead.y < 0 ||
          nextHead.y >= GRID_SIZE;

        const hitsSelf = prevSnake.some(
          (segment) => segment.x === nextHead.x && segment.y === nextHead.y
        );

        if (hitsWall || hitsSelf) {
          setGameOver(true);
          setIsRunning(false);
          return prevSnake;
        }

        const eatsFood = nextHead.x === food.x && nextHead.y === food.y;
        const nextSnake = [nextHead, ...prevSnake];
        if (!eatsFood) {
          nextSnake.pop();
        } else {
          setScore((s) => s + 1);
          setFood(spawnFood(nextSnake));
        }

        return nextSnake;
      });
    }, 160);

    return () => window.clearInterval(interval);
  }, [isRunning, gameOver, food]);

  return (
    <div className="rounded-xl border border-[#C0C0C0] bg-[#EAEAEF] p-4 dark:border-[#C0C0C0]/25 dark:bg-[#352620]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-[#2D1F1A] dark:text-white">
            Interactive Browser Preview
          </p>
          <p className="text-xs text-[#5E4A43] dark:text-[#C8C7CC]">
            Use arrow keys or buttons below to test the grid logic
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="font-mono-tabular text-xs font-semibold text-[#65483E] dark:text-[#DCD3EF]">
            Score: {score}
          </span>
          <button
            type="button"
            onClick={() => (gameOver ? resetGame() : setIsRunning((r) => !r))}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#65483E] px-3 py-1.5 text-xs font-semibold text-[#FAF9FB] transition-colors hover:bg-[#4B352D] hover:text-[#DCD3EF] dark:bg-[#DCD3EF] dark:text-[#2D1F1A] dark:hover:bg-[#CEC2EA] whitespace-nowrap shrink-0"
          >
            {gameOver ? (
              <>
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Play Again</span>
              </>
            ) : isRunning ? (
              <>
                <Pause className="h-3.5 w-3.5" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" />
                <span>Start</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="mt-4 flex flex-col items-center gap-4 sm:flex-row sm:items-start sm:justify-between">
        {/* Grid Board */}
        <div
          className="grid gap-0.5 rounded-lg border border-[#C0C0C0] bg-[#2D1F1A] p-1.5"
          style={{
            gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))`,
            width: '224px',
            height: '224px',
          }}
          role="application"
          aria-label="Interactive Snake game preview grid"
        >
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, idx) => {
            const x = idx % GRID_SIZE;
            const y = Math.floor(idx / GRID_SIZE);
            const isHead = snake[0].x === x && snake[0].y === y;
            const isBody = snake.slice(1).some((p) => p.x === x && p.y === y);
            const isFood = food.x === x && food.y === y;

            return (
              <div
                key={idx}
                className={`rounded-[2px] ${
                  isHead
                    ? 'bg-[#DCD3EF]'
                    : isBody
                      ? 'bg-[#C0C0C0]'
                      : isFood
                        ? 'bg-white ring-1 ring-[#DCD3EF]'
                        : 'bg-[#3F2C25]'
                }`}
              />
            );
          })}
        </div>

        {/* Touch/Click Controls */}
        <div className="flex flex-col items-center gap-1.5 self-center">
          <button
            type="button"
            onClick={() => changeDirection('UP')}
            aria-label="Move up"
            className="h-10 w-10 rounded-lg border border-[#C0C0C0] bg-white text-xs font-semibold text-[#2D1F1A] hover:bg-[#DCD3EF] dark:border-[#C0C0C0]/30 dark:bg-[#261B17] dark:text-[#FAF9FB] dark:hover:bg-[#DCD3EF] dark:hover:text-[#2D1F1A]"
          >
            ↑
          </button>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => changeDirection('LEFT')}
              aria-label="Move left"
              className="h-10 w-10 rounded-lg border border-[#C0C0C0] bg-white text-xs font-semibold text-[#2D1F1A] hover:bg-[#DCD3EF] dark:border-[#C0C0C0]/30 dark:bg-[#261B17] dark:text-[#FAF9FB] dark:hover:bg-[#DCD3EF] dark:hover:text-[#2D1F1A]"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => changeDirection('DOWN')}
              aria-label="Move down"
              className="h-10 w-10 rounded-lg border border-[#C0C0C0] bg-white text-xs font-semibold text-[#2D1F1A] hover:bg-[#DCD3EF] dark:border-[#C0C0C0]/30 dark:bg-[#261B17] dark:text-[#FAF9FB] dark:hover:bg-[#DCD3EF] dark:hover:text-[#2D1F1A]"
            >
              ↓
            </button>
            <button
              type="button"
              onClick={() => changeDirection('RIGHT')}
              aria-label="Move right"
              className="h-10 w-10 rounded-lg border border-[#C0C0C0] bg-white text-xs font-semibold text-[#2D1F1A] hover:bg-[#DCD3EF] dark:border-[#C0C0C0]/30 dark:bg-[#261B17] dark:text-[#FAF9FB] dark:hover:bg-[#DCD3EF] dark:hover:text-[#2D1F1A]"
            >
              →
            </button>
          </div>
          {gameOver && (
            <p className="mt-2 text-xs font-medium text-[#65483E] dark:text-[#DCD3EF]">
              Collision detected — press Play Again!
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
