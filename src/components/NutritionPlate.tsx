import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Utensils, CheckCircle2, Info, ChevronRight } from 'lucide-react';
import { cn } from '../lib/utils';

interface FoodItem {
  id: string;
  name: string;
  nameKn: string;
  description: string;
  category: 'staple' | 'protein' | 'vegetable' | 'fruit' | 'dairy';
}

const LOCAL_FOODS: FoodItem[] = [
  { id: 'ragi', name: 'Ragi Mudde/Ganji', nameKn: 'ರಾಗಿ ಮುದ್ದೆ/ಗಂಜಿ', description: 'Rich in Calcium and Iron', category: 'staple' },
  { id: 'jowar', name: 'Jowar Roti', nameKn: 'ಜೋಳದ ರೊಟ್ಟಿ', description: 'High in Fiber', category: 'staple' },
  { id: 'greens', name: 'Leafy Greens', nameKn: 'ಹಸಿರು ಸೊಪ್ಪು', description: 'Folic Acid source', category: 'vegetable' },
  { id: 'pulses', name: 'Pulses (Dal)', nameKn: 'ಬೇಳೆಕಾಳುಗಳು', description: 'Protein for growth', category: 'protein' },
  { id: 'milk', name: 'Milk/Curd', nameKn: 'ಹಾಲು/ಮೊಸರು', description: 'Bone strength', category: 'dairy' },
  { id: 'seasonal_fruit', name: 'Seasonal Fruit', nameKn: 'ಋತುಮಾನದ ಹಣ್ಣು', description: 'Vitamins booster', category: 'fruit' },
];

export default function NutritionPlate() {
  const [completed, setCompleted] = useState<string[]>([]);
  const [showTip, setShowTip] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem('matru_sneh_nutrition');
    if (saved) {
      const { date, items } = JSON.parse(saved);
      const today = new Date().toDateString();
      if (date === today) {
        setCompleted(items);
      }
    }
  }, []);

  const toggleFood = (id: string) => {
    setCompleted(prev => {
      const next = prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id];
      localStorage.setItem('matru_sneh_nutrition', JSON.stringify({
        date: new Date().toDateString(),
        items: next
      }));
      return next;
    });
  };

  const progress = Math.round((completed.length / LOCAL_FOODS.length) * 100);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 pb-10">
      {/* Progress Header */}
      <div className="bg-emerald-500 rounded-[2rem] p-6 text-white shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-20">
          <Utensils size={80} />
        </div>
        <div className="relative z-10">
          <h2 className="text-lg font-medium opacity-90 mb-1">ಇಂದಿನ ಪೌಷ್ಟಿಕಾಂಶ</h2>
          <div className="flex items-baseline gap-2">
            <span className="text-6xl font-bold">{progress}%</span>
            <span className="text-xl opacity-80">ಪೂರ್ಣಗೊಂಡಿದೆ</span>
          </div>
          <div className="mt-4 w-full bg-white/20 h-2 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              className="h-full bg-white"
            />
          </div>
        </div>
      </div>

      {/* Tip Card */}
      {showTip && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-emerald-50 border border-emerald-100 p-4 rounded-2xl flex gap-3 relative"
        >
          <div className="bg-emerald-100 p-2 rounded-xl h-fit">
            <Info className="text-emerald-600 w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-emerald-900 mb-1">ಆರೋಗ್ಯ ಸಲಹೆ:</h4>
            <p className="text-emerald-700 text-sm">ದಿನಕ್ಕೆ ಕನಿಷ್ಠ 8 ಲೋಟ ನೀರು ಕುಡಿಯಿರಿ ಮತ್ತು ತಾಜಾ ಆಹಾರವನ್ನೇ ಸೇವಿಸಿ.</p>
          </div>
          <button onClick={() => setShowTip(false)} className="absolute top-2 right-2 text-emerald-400 hover:text-emerald-600">
            <ChevronRight size={18} />
          </button>
        </motion.div>
      )}

      {/* Food Checklist */}
      <div className="space-y-3">
        <h3 className="font-bold text-gray-800 ml-1">ಪೌಷ್ಟಿಕ ಆಹಾರದ ಪಟ್ಟಿ</h3>
        {LOCAL_FOODS.map((food) => (
          <button
            key={food.id}
            onClick={() => toggleFood(food.id)}
            className={cn(
              "w-full flex items-center gap-4 p-4 rounded-2xl border transition-all duration-200 text-left",
              completed.includes(food.id)
                ? "bg-emerald-50 border-emerald-200 shadow-sm"
                : "bg-white border-gray-100 shadow-sm"
            )}
          >
            <div className={cn(
              "w-7 h-7 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all",
              completed.includes(food.id)
                ? "bg-emerald-500 border-emerald-500"
                : "border-gray-200"
            )}>
              {completed.includes(food.id) && <CheckCircle2 className="w-5 h-5 text-white" />}
            </div>
            <div className="flex-1">
              <h4 className={cn(
                "font-bold text-base leading-tight",
                completed.includes(food.id) ? "text-emerald-900 line-through opacity-70" : "text-gray-800"
              )}>
                {food.nameKn}
              </h4>
              <p className={cn(
                "text-xs mt-1",
                completed.includes(food.id) ? "text-emerald-600 opacity-60" : "text-gray-500"
              )}>
                {food.description}
              </p>
            </div>
            <div className={cn(
              "px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider",
              completed.includes(food.id) ? "bg-emerald-100 text-emerald-700" : "bg-gray-100 text-gray-400"
            )}>
              {food.category}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
