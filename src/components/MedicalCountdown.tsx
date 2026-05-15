import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Calendar, Bell, Plus, Trash2, Clock, CheckCircle2 } from 'lucide-react';
import { format, differenceInDays, isAfter } from 'date-fns';
import { cn } from '../lib/utils';

interface Reminder {
  id: string;
  title: string;
  date: string;
  type: 'scan' | 'vaccination' | 'checkup';
}

const DEFAULT_REMINDERS: Reminder[] = [
  { id: '1', title: 'ಮೂರನೇ ತ್ರೈಮಾಸಿಕ ಸ್ಕ್ಯಾನ್', date: '2026-06-15', type: 'scan' },
  { id: '2', title: 'ಟಿಟಿ ವ್ಯಾಕ್ಸಿನೇಷನ್', date: '2026-05-25', type: 'vaccination' },
];

export default function MedicalCountdown() {
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [showAdd, setShowAdd] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDate, setNewDate] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('matru_sneh_reminders');
    if (saved) {
      setReminders(JSON.parse(saved));
    } else {
      setReminders(DEFAULT_REMINDERS);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('matru_sneh_reminders', JSON.stringify(reminders));
  }, [reminders]);

  const addReminder = () => {
    if (!newTitle || !newDate) return;
    const r: Reminder = {
      id: Math.random().toString(36).substr(2, 9),
      title: newTitle,
      date: newDate,
      type: 'checkup'
    };
    setReminders([...reminders, r]);
    setNewTitle('');
    setNewDate('');
    setShowAdd(false);
  };

  const removeReminder = (id: string) => {
    setReminders(prev => prev.filter(r => r.id !== id));
  };

  const sortedReminders = [...reminders].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 pb-10">
      {/* Header Card */}
      <div className="bg-amber-500 rounded-[2rem] p-6 text-white shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-20">
          <Calendar size={80} />
        </div>
        <div className="relative z-10">
          <h2 className="text-lg font-medium opacity-90 mb-1">ನಂತರದ ಭೇಟಿ</h2>
          {sortedReminders.length > 0 ? (
            <>
              <div className="flex items-baseline gap-2">
                <span className="text-6xl font-bold">
                  {differenceInDays(new Date(sortedReminders[0].date), new Date())}
                </span>
                <span className="text-xl opacity-80">ದಿನಗಳು ಬಾಕಿ</span>
              </div>
              <p className="mt-4 text-sm bg-white/20 inline-block px-3 py-1 rounded-full backdrop-blur-sm">
                ಮುಂದೆ: {sortedReminders[0].title}
              </p>
            </>
          ) : (
            <p className="text-xl font-bold">ಯಾವುದೇ ನೆನಪಿಡಿಗಳು ಇಲ್ಲ</p>
          )}
        </div>
      </div>

      {/* Reminder List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-2">
          <h3 className="font-bold text-gray-800">ತಪಾಸಣೆಯ ವೇಳಾಪಟ್ಟಿ</h3>
          <button 
            onClick={() => setShowAdd(!showAdd)}
            className="bg-amber-100 text-amber-700 p-2 rounded-full hover:bg-amber-200 transition-colors"
          >
            <Plus size={20} />
          </button>
        </div>

        {showAdd && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white p-4 rounded-3xl border-2 border-amber-500 shadow-sm space-y-4"
          >
            <input 
              type="text" 
              placeholder="ವಿಷಯ (ಉದಾ: ಮುಂದಿನ ಭೇಟಿ)" 
              className="w-full p-3 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-amber-500"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
            />
            <input 
              type="date" 
              className="w-full p-3 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-amber-500"
              value={newDate}
              onChange={(e) => setNewDate(e.target.value)}
            />
            <div className="flex gap-2">
              <button 
                onClick={() => setShowAdd(false)}
                className="flex-1 p-3 rounded-xl bg-gray-100 text-gray-600 font-bold"
              >
                ರದ್ದುಮಾಡಿ
              </button>
              <button 
                onClick={addReminder}
                className="flex-3 p-3 rounded-xl bg-amber-500 text-white font-bold"
              >
                ಸೇರಿಸಿ
              </button>
            </div>
          </motion.div>
        )}

        <div className="space-y-3">
          {sortedReminders.length === 0 ? (
            <div className="text-center py-10 text-gray-400 italic">ನೆನಪಿಡಿಗಳನ್ನು ಇಲ್ಲಿ ಸೇರಿಸಿ</div>
          ) : (
            sortedReminders.map((r) => {
              const daysLeft = differenceInDays(new Date(r.date), new Date());
              return (
                <div 
                  key={r.id}
                  className={cn(
                    "bg-white p-4 rounded-3xl border flex items-center gap-4 shadow-sm relative overflow-hidden",
                    daysLeft < 3 ? "border-amber-200" : "border-gray-100"
                  )}
                >
                  {daysLeft < 3 && (
                    <div className="absolute top-0 right-0 bg-red-500 text-white text-[10px] px-3 py-1 font-bold rounded-bl-xl uppercase tracking-tighter">
                      ತುರ್ತು
                    </div>
                  )}
                  <div className={cn(
                    "p-3 rounded-2xl",
                    r.type === 'scan' ? "bg-purple-100 text-purple-600" :
                    r.type === 'vaccination' ? "bg-blue-100 text-blue-600" :
                    "bg-green-100 text-green-600"
                  )}>
                    <Clock size={24} />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-800 leading-tight">{r.title}</h4>
                    <p className="text-xs text-gray-500 mt-1">ದಿನಾಂಕ: {format(new Date(r.date), 'dd MMM yyyy')}</p>
                  </div>
                  <div className="text-right flex flex-col items-end gap-2">
                    <span className={cn(
                      "text-xs font-bold px-2 py-1 rounded-lg",
                      daysLeft < 0 ? "bg-gray-100 text-gray-400" : 
                      daysLeft < 3 ? "bg-red-50 text-red-600" : "bg-green-50 text-green-600"
                    )}>
                      {daysLeft < 0 ? 'ಮುಕ್ತಾಯ' : `${daysLeft} ದಿನಗಳು`}
                    </span>
                    <button onClick={() => removeReminder(r.id)} className="text-gray-300 hover:text-red-500">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
