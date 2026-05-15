import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Activity, History, Trash2, CheckCircle2 } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '../lib/utils';

interface Kick {
  id: string;
  timestamp: number;
}

export default function KickCounter() {
  const [kicks, setKicks] = useState<Kick[]>([]);
  const [isDebouncing, setIsDebouncing] = useState(false);
  const [sessionActive, setSessionActive] = useState(false);

  // Load kicks from local storage (acting like Room DB for now)
  useEffect(() => {
    const savedKicks = localStorage.getItem('matru_sneh_kicks');
    if (savedKicks) {
      setKicks(JSON.parse(savedKicks));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('matru_sneh_kicks', JSON.stringify(kicks));
  }, [kicks]);

  const addKick = () => {
    if (isDebouncing) return;
    
    setIsDebouncing(true);
    const newKick = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: Date.now(),
    };
    
    setKicks(prev => [newKick, ...prev]);
    
    // Debounce for 1 second to prevent double taps
    setTimeout(() => {
      setIsDebouncing(false);
    }, 1000);
  };

  const removeKick = (id: string) => {
    setKicks(prev => prev.filter(k => k.id !== id));
  };

  const clearKicks = () => {
    if (confirm('ಎಲ್ಲಾ ದಾಖಲೆಗಳನ್ನು ಅಳಿಸಬೇಕೆ?')) {
      setKicks([]);
    }
  };

  const todayCount = kicks.filter(k => {
    const d = new Date(k.timestamp);
    const today = new Date();
    return d.getDate() === today.getDate() && 
           d.getMonth() === today.getMonth() && 
           d.getFullYear() === today.getFullYear();
  }).length;

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
      {/* Summary Header */}
      <div className="bg-blue-500 rounded-[2rem] p-6 text-white shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-20">
          <Activity size={80} />
        </div>
        <h2 className="text-lg font-medium opacity-90 mb-1">ಇಂದಿನ ಒಟ್ಟು ಕಿಕ್ಸ್</h2>
        <div className="flex items-baseline gap-2">
          <span className="text-6xl font-bold">{todayCount}</span>
          <span className="text-xl opacity-80">ಬಾರಿ</span>
        </div>
        <p className="mt-4 text-sm bg-white/20 inline-block px-3 py-1 rounded-full backdrop-blur-sm">
          ಮಗು ಆರೋಗ್ಯವಾಗಿದೆ ಎಂದು ಇದು ಸೂಚಿಸುತ್ತದೆ
        </p>
      </div>

      {/* Main Counter Button */}
      <div className="flex flex-col items-center justify-center py-8">
        <motion.button
          whileTap={{ scale: 0.9 }}
          disabled={isDebouncing}
          onClick={addKick}
          className={cn(
            "w-56 h-56 rounded-full shadow-2xl flex flex-col items-center justify-center transition-all duration-300",
            isDebouncing 
              ? "bg-gray-200 border-gray-300 cursor-not-allowed scale-95" 
              : "bg-white border-8 border-blue-500 active:bg-blue-50"
          )}
        >
          <div className={cn(
            "p-4 rounded-full mb-2",
            isDebouncing ? "bg-gray-300" : "bg-blue-100"
          )}>
            <Activity className={cn(
              "w-12 h-12",
              isDebouncing ? "text-gray-400" : "text-blue-600"
            )} />
          </div>
          <span className={cn(
            "font-bold text-xl",
            isDebouncing ? "text-gray-400" : "text-blue-900"
          )}>
            {isDebouncing ? "ದಾಖಲಾಗುತ್ತಿದೆ..." : "ಕಿಕ್ ಟ್ಯಾಪ್ ಮಾಡಿ"}
          </span>
          <p className="text-[10px] uppercase tracking-widest text-gray-400 mt-2">ಇಲ್ಲಿ ಒತ್ತಿರಿ</p>
        </motion.button>
      </div>

      {/* History List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-2">
          <div className="flex items-center gap-2 text-gray-800 font-bold">
            <History size={20} className="text-blue-500" />
            <h3>ಇತಿಹಾಸ (ಇಂದು)</h3>
          </div>
          {kicks.length > 0 && (
            <button onClick={clearKicks} className="text-red-500 text-xs font-medium bg-red-50 px-3 py-1 rounded-full">
              ತೆರವುಗೊಳಿಸಿ
            </button>
          )}
        </div>

        <div className="space-y-2">
          {kicks.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-3xl border border-dashed border-gray-200 text-gray-400 italic">
              ಇನ್ನೂ ಯಾವುದೇ ಟ್ಯಾಪ್‌ಗಳನ್ನು ದಾಖಲಿಸಿಲ್ಲ
            </div>
          ) : (
            kicks.map((kick, index) => (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                key={kick.id}
                className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 font-bold text-xs">
                    {kicks.length - index}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">ಕಿಕ್ ದಾಖಲಾಗಿದೆ</p>
                    <p className="text-xs text-gray-500">{format(kick.timestamp, 'hh:mm:ss a')}</p>
                  </div>
                </div>
                <button 
                  onClick={() => removeKick(kick.id)}
                  className="p-2 text-gray-300 hover:text-red-500 transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
