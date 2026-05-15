import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertTriangle, Phone, MapPin, X, Info, ShieldAlert } from 'lucide-react';
import { cn } from '../lib/utils';

const DANGER_SIGNS = [
  { id: 'bleeding', label: 'ಯೋನಿ ಮೂಲಕ ರಕ್ತಸ್ರಾವ', desc: 'Vaginal Bleeding' },
  { id: 'headache', label: 'ತೀವ್ರ ತಲೆನೋವು / ದೃಷ್ಟಿ ಮಂದವಾಗುವುದು', desc: 'Severe headache or blurred vision' },
  { id: 'swelling', label: 'ಮುಖ ಮತ್ತು ಕಾಲುಗಳಲ್ಲಿ ತೀವ್ರ ಊತ', desc: 'Severe swelling of face and legs' },
  { id: 'fever', label: 'ಅತಿ ಹೆಚ್ಚು ಜ್ವರ', desc: 'High fever' },
  { id: 'pain', label: 'ತೀವ್ರವಾದ ಹೊಟ್ಟೆ ನೋವು', desc: 'Severe abdominal pain' },
  { id: 'no_movement', label: 'ಮಗುವಿನ ಚಲನೆ ಕಡಿಮೆಯಾಗುವುದು', desc: 'Reduced fetal movement' },
];

export default function HealthAlert() {
  const [selectedSigns, setSelectedSigns] = useState<string[]>([]);
  const [showAlert, setShowAlert] = useState(false);

  const toggleSign = (id: string) => {
    setSelectedSigns(prev => 
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  const hasSigns = selectedSigns.length > 0;

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
      {/* Risk Assessment Header */}
      <div className={cn(
        "rounded-[2rem] p-6 text-white shadow-xl transition-all duration-500 relative overflow-hidden",
        hasSigns ? "bg-red-500" : "bg-gray-800"
      )}>
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <ShieldAlert size={100} />
        </div>
        <div className="relative z-10">
          <h2 className="text-lg font-medium opacity-90 mb-1">ಆರೋಗ್ಯ ಸ್ಥಿತಿ</h2>
          <div className="text-3xl font-bold leading-tight">
            {hasSigns ? "ತಡಮಾಡಬೇಡಿ! ತಕ್ಷಣ ವೈದ್ಯರನ್ನು ಭೇಟಿಯಾಗಿ" : "ನೀವು ಸುರಕ್ಷಿತವಾಗಿದ್ದೀರಿ"}
          </div>
          <p className="mt-4 text-sm opacity-80 leading-relaxed font-light">
            ಅಪಾಯದ ಲಕ್ಷಣಗಳನ್ನು ತಕ್ಷಣವೇ ಗಮನಿಸಿ ಮತ್ತು ಸರಿಯಾದ ಸಮಯದಲ್ಲಿ ಚಿಕಿತ್ಸೆ ಪಡೆಯಿರಿ.
          </p>
        </div>
      </div>

      {/* Danger Signs Checklist */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <h3 className="font-bold text-gray-800">ಅಪಾಯದ ಲಕ್ಷಣಗಳನ್ನು ಗುರುತಿಸಿ (Danger Signs)</h3>
          {hasSigns && (
             <button 
                onClick={() => setSelectedSigns([])}
                className="text-xs text-gray-500 underline"
             >
               ತೆರವುಗೊಳಿಸಿ
             </button>
          )}
        </div>
        
        <div className="grid gap-3">
          {DANGER_SIGNS.map(sign => (
            <button
              key={sign.id}
              onClick={() => toggleSign(sign.id)}
              className={cn(
                "flex items-center gap-4 p-4 rounded-3xl border-2 text-left transition-all",
                selectedSigns.includes(sign.id)
                  ? "border-red-500 bg-red-50"
                  : "border-gray-100 bg-white"
              )}
            >
              <div className={cn(
                "w-6 h-6 rounded-md border-2 flex items-center justify-center flex-shrink-0 transition-all",
                selectedSigns.includes(sign.id) ? "bg-red-500 border-red-500" : "border-gray-200"
              )}>
                {selectedSigns.includes(sign.id) && <X className="text-white w-4 h-4" />}
              </div>
              <div>
                <p className={cn(
                  "font-bold leading-snug",
                  selectedSigns.includes(sign.id) ? "text-red-900" : "text-gray-800"
                )}>
                  {sign.label}
                </p>
                <p className="text-[10px] text-gray-400 uppercase tracking-wide mt-1">{sign.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Emergency Actions */}
      <AnimatePresence>
        {hasSigns && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-24 left-4 right-4 z-50 space-y-3"
          >
            <div className="bg-red-600 rounded-3xl p-6 shadow-2xl text-white">
              <div className="flex items-start gap-4 mb-4">
                <div className="bg-white/20 p-2 rounded-xl">
                  <AlertTriangle className="text-white w-6 h-6 animate-pulse" />
                </div>
                <div>
                  <h4 className="font-bold text-lg leading-tight">ತಕ್ಷಣದ ಕ್ರಮಗಳು (Immediate Actions)</h4>
                  <p className="text-white/80 text-xs mt-1">ಕೆಳಗಿನ ಸಂಖ್ಯೆಗಳಿಗೆ ತಕ್ಷಣ ಕರೆ ಮಾಡಿ ಅಥವಾ ಹತ್ತಿರದ ಆಸ್ಪತ್ರೆಗೆ ಹೋಗಿ.</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <a href="tel:108" className="flex items-center justify-center gap-2 bg-white text-red-600 p-4 rounded-2xl font-bold shadow-sm active:scale-95 transition-transform">
                  <Phone size={18} />
                  108 ಕರೆ ಮಾಡಿ
                </a>
                <button className="flex items-center justify-center gap-2 bg-red-700 text-white p-4 rounded-2xl font-bold border border-red-500 active:scale-95 transition-transform text-xs">
                  <MapPin size={18} />
                  ಹತ್ತಿರದ ಆಸ್ಪತ್ರೆ
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="bg-blue-50 border border-blue-100 p-4 rounded-3xl flex gap-3">
        <Info className="text-blue-500 w-5 h-5 flex-shrink-0" />
        <p className="text-xs text-blue-800 leading-relaxed">
          ಈ ಸಿಸ್ಟಮ್ ಪ್ರಾಥಮಿಕ ಮಾಹಿತಿಗಾಗಿ ಮಾತ್ರ. ಯಾವುದೇ ಲಕ್ಷಣಗಳು ಕಂಡುಬಂದಲ್ಲಿ ಕೂಡಲೆ ವೈದ್ಯಕೀಯ ಸಹಾಯ ಪಡೆಯಿರಿ.
        </p>
      </div>
    </div>
  );
}
