import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { Trophy, RotateCcw, Settings2, UserCheck } from 'lucide-react';
import { Person } from '../types';
import { cn } from '../lib/utils';

interface LuckyDrawProps {
  names: Person[];
}

export default function LuckyDraw({ names }: LuckyDrawProps) {
  const [isDrawing, setIsDrawing] = useState(false);
  const [winner, setWinner] = useState<Person | null>(null);
  const [repeatable, setRepeatable] = useState(false);
  const [availableNames, setAvailableNames] = useState<Person[]>([]);
  const [history, setHistory] = useState<Person[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    setAvailableNames(names);
  }, [names]);

  const startDraw = () => {
    if (availableNames.length === 0) {
      alert('名單已抽完或名單為空！');
      return;
    }

    setIsDrawing(true);
    setWinner(null);

    let count = 0;
    const maxCount = 30; // Number of cycles before stopping
    
    const animate = () => {
      setCurrentIndex(Math.floor(Math.random() * availableNames.length));
      count++;
      
      if (count < maxCount) {
        timerRef.current = window.setTimeout(animate, 50 + count * 5);
      } else {
        const finalWinnerIndex = Math.floor(Math.random() * availableNames.length);
        const finalWinner = availableNames[finalWinnerIndex];
        
        setWinner(finalWinner);
        setIsDrawing(false);
        confetti({
          particleCount: 150,
          spread: 70,
          origin: { y: 0.6 }
        });

        if (!repeatable) {
          setAvailableNames(prev => prev.filter(p => p.id !== finalWinner.id));
        }
        setHistory(prev => [finalWinner, ...prev]);
      }
    };

    animate();
  };

  const reset = () => {
    setAvailableNames(names);
    setHistory([]);
    setWinner(null);
  };

  if (names.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-slate-400">
        <Trophy className="w-16 h-16 mb-4 opacity-20" />
        <p className="text-lg">請先在「名單來源」加入姓名</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-8">
      {/* Controls */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <Settings2 className="w-5 h-5 text-slate-400" />
            <span className="font-medium">設定</span>
          </div>
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={repeatable}
              onChange={(e) => setRepeatable(e.target.checked)}
              className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500"
            />
            <span className="text-sm text-slate-600">允許重複抽取</span>
          </label>
        </div>
        <div className="text-sm text-slate-500">
          剩餘人數: <span className="font-bold text-blue-600">{availableNames.length}</span> / {names.length}
        </div>
        <button
          onClick={reset}
          className="flex items-center gap-1 text-xs text-slate-400 hover:text-slate-600 transition-colors"
        >
          <RotateCcw className="w-3 h-3" /> 重置抽籤
        </button>
      </div>

      {/* Main Stage */}
      <div className="relative aspect-video bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col items-center justify-center border-8 border-white">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="grid grid-cols-10 gap-4 p-4">
            {Array.from({ length: 50 }).map((_, i) => (
              <div key={i} className="text-white text-[10px] font-mono whitespace-nowrap overflow-hidden">
                {names[i % names.length]?.name || 'LUCKY'}
              </div>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {isDrawing ? (
            <motion.div
              key="drawing"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.2 }}
              className="text-6xl md:text-8xl font-bold text-white tracking-tighter"
            >
              {availableNames[currentIndex]?.name}
            </motion.div>
          ) : winner ? (
            <motion.div
              key="winner"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center gap-4"
            >
              <motion.div
                animate={{ rotate: [0, -10, 10, -10, 10, 0] }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <Trophy className="w-20 h-20 text-yellow-400 drop-shadow-glow" />
              </motion.div>
              <h3 className="text-white/60 text-xl font-medium uppercase tracking-widest">恭喜中獎</h3>
              <div className="text-7xl md:text-9xl font-black text-white drop-shadow-2xl">
                {winner.name}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="idle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center space-y-4"
            >
              <div className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-white/20">
                <Trophy className="w-12 h-12 text-white/40" />
              </div>
              <h2 className="text-white text-3xl font-bold">準備好抽獎了嗎？</h2>
              <p className="text-white/40">點擊下方按鈕開始隨機抽取</p>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="absolute bottom-12">
          <button
            onClick={startDraw}
            disabled={isDrawing || availableNames.length === 0}
            className={cn(
              "px-12 py-4 rounded-full text-xl font-bold shadow-xl transition-all active:scale-95",
              isDrawing || availableNames.length === 0
                ? "bg-slate-700 text-slate-500 cursor-not-allowed"
                : "bg-white text-slate-900 hover:bg-blue-50 hover:scale-105"
            )}
          >
            {isDrawing ? '正在抽取...' : '開始抽籤'}
          </button>
        </div>
      </div>

      {/* History */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-4 bg-slate-50 border-b border-slate-100 flex items-center gap-2">
          <UserCheck className="w-4 h-4 text-slate-500" />
          <span className="text-sm font-semibold text-slate-700">中獎紀錄</span>
        </div>
        <div className="p-4 max-h-48 overflow-y-auto">
          {history.length === 0 ? (
            <p className="text-center text-slate-400 py-4 italic text-sm">尚無紀錄</p>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {history.map((p, i) => (
                <div key={`${p.id}-${i}`} className="flex items-center justify-between p-2 bg-slate-50 rounded-lg border border-slate-100">
                  <span className="text-sm font-medium truncate">{p.name}</span>
                  <span className="text-[10px] text-slate-400 font-mono">#{history.length - i}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
