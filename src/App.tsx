import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Utensils, 
  Calendar, 
  AlertTriangle, 
  Baby, 
  Home,
  Activity,
  User as UserIcon
} from 'lucide-react';
import { cn } from './lib/utils';

// Components
import KickCounter from './components/KickCounter';
import NutritionPlate from './components/NutritionPlate';
import MedicalCountdown from './components/MedicalCountdown';
import HealthAlert from './components/HealthAlert';

// Types
type Tab = 'home' | 'kicks' | 'nutrition' | 'reminders' | 'profile' | 'alerts';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [lastTab, setLastTab] = useState<Tab>('home');
  const [growthUpdate, setGrowthUpdate] = useState<string>('ಲೋಡ್ ಆಗುತ್ತಿದೆ...');
  const [week, setWeek] = useState(24);

  useEffect(() => {
    fetchGrowthUpdate(week);
  }, [week]);

  const fetchGrowthUpdate = async (w: number) => {
    try {
      const res = await fetch('/api/growth-update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ week: w }),
      });
      const data = await res.json();
      setGrowthUpdate(data.update);
    } catch (err) {
      setGrowthUpdate('ಮಾಹಿತಿ ಪಡೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.');
    }
  };

  const openAlerts = () => {
    setLastTab(activeTab);
    setActiveTab('alerts');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'home': return <HomeDashboard growthUpdate={growthUpdate} week={week} />;
      case 'kicks': return <KickCounter />;
      case 'nutrition': return <NutritionPlate />;
      case 'reminders': return <MedicalCountdown />;
      case 'alerts': return <HealthAlert />;
      case 'profile': return <Profile week={week} setWeek={setWeek} />;
      default: return <HomeDashboard growthUpdate={growthUpdate} week={week} />;
    }
  };

  return (
    <div className="flex flex-col h-screen bg-[#FDF8F3] text-gray-900 font-sans overflow-hidden max-w-md mx-auto shadow-2xl">
      {/* Header */}
      <header className="p-4 bg-white border-b border-rose-100 flex items-center justify-between shadow-sm sticky top-0 z-30">
        <div 
          className="flex items-center gap-2 cursor-pointer" 
          onClick={() => setActiveTab('home')}
        >
          <div className="bg-rose-500 p-2 rounded-xl">
            <Baby className="text-white w-6 h-6" />
          </div>
          <h1 className="text-xl font-bold text-rose-900">Matru-Sneh</h1>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={openAlerts}
            className={cn(
              "p-2 rounded-full transition-colors",
              activeTab === 'alerts' ? "bg-red-500 text-white" : "bg-red-50 text-red-600"
            )}
          >
            <AlertTriangle className="w-5 h-5" />
          </button>
          <button 
            onClick={() => setActiveTab('profile')}
            className={cn(
               "p-2 rounded-full",
               activeTab === 'profile' ? "bg-rose-500 text-white" : "bg-rose-50 text-rose-600"
            )}
          >
            <UserIcon className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pb-28">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="p-4"
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-rose-100 flex justify-around items-center p-2 pb-8 z-30 max-w-md mx-auto">
        <NavButton 
          active={activeTab === 'home'} 
          onClick={() => setActiveTab('home')} 
          icon={<Home />} 
          label="ಮುಖಪುಟ" 
        />
        <NavButton 
          active={activeTab === 'kicks'} 
          onClick={() => setActiveTab('kicks')} 
          icon={<Activity />} 
          label="ಕಿಕ್ಸ್" 
        />
        <NavButton 
          active={activeTab === 'nutrition'} 
          onClick={() => setActiveTab('nutrition')} 
          icon={<Utensils />} 
          label="ಊಟ" 
        />
        <NavButton 
          active={activeTab === 'reminders'} 
          onClick={() => setActiveTab('reminders')} 
          icon={<Calendar />} 
          label="ದಿನಾಂಕ" 
        />
      </nav>
    </div>
  );
}

function NavButton({ active, onClick, icon, label }: { 
  active: boolean, 
  onClick: () => void, 
  icon: React.ReactNode, 
  label: string 
}) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex flex-col items-center gap-1 transition-all duration-200",
        active ? "text-rose-600 font-semibold scale-110" : "text-gray-400"
      )}
    >
      <div className={cn(
        "p-2 rounded-full",
        active ? "bg-rose-50" : "bg-transparent"
      )}>
        {icon}
      </div>
      <span className="text-[10px] uppercase tracking-wider">{label}</span>
      {active && (
        <motion.div 
          layoutId="nav-dot"
          className="w-1 h-1 bg-rose-600 rounded-full"
        />
      )}
    </button>
  );
}

function HomeDashboard({ growthUpdate, week }: { growthUpdate: string, week: number }) {
  return (
    <div className="space-y-6">
      {/* Weekly Update Card */}
      <section className="bg-white p-6 rounded-[2.5rem] border border-rose-100 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-rose-50 rounded-full -mr-10 -mt-10 opacity-50" />
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <Baby className="text-rose-500 w-4 h-4" />
            <h2 className="text-sm font-bold text-rose-600 uppercase tracking-widest">ವಾರ {week}: ಗರ್ಭಾವಸ್ಥೆ</h2>
          </div>
          <div className="bg-rose-500 rounded-3xl p-5 mb-4 shadow-inner">
             <p className="text-white text-lg leading-relaxed font-medium">{growthUpdate}</p>
          </div>
          <p className="text-gray-400 text-[10px] italic leading-tight">* ನಿಮ್ಮ ಮಗುವಿನ ಬೆಳವಣಿಗೆಯ ಸುಳಿವು ನೀಡುವ ಡಿಜಿಟಲ್ ಮಾರ್ಗದರ್ಶಿ.</p>
        </div>
      </section>

      {/* Summary Section */}
      <h3 className="font-bold text-gray-800 ml-1">ಇಂದಿನ ಮುಖ್ಯಾಂಶಗಳು</h3>
      <div className="grid grid-cols-2 gap-4">
        <StatCard 
          icon={<Activity className="text-blue-500" />} 
          title="ಕಿಕ್ಸ್ ದಾಖಲೆ" 
          value="ಉತ್ತಮ" 
          color="bg-blue-50"
        />
        <StatCard 
          icon={<Utensils className="text-emerald-500" />} 
          title="ಊಟದ ಪಟ್ಟಿ" 
          value="75%" 
          color="bg-emerald-50"
        />
      </div>

      {/* Action Buttons */}
      <button className="w-full bg-rose-100 text-rose-700 p-5 rounded-3xl font-bold flex items-center justify-between shadow-sm active:scale-95 transition-transform">
        <span>ಚೆಕ್-ಅಪ್ ವಿವರಗಳು</span>
        <Calendar size={20} />
      </button>
    </div>
  );
}

function StatCard({ icon, title, value, color }: { icon: any, title: string, value: string, color: string }) {
  return (
    <div className={cn("p-5 rounded-[2rem] border border-transparent shadow-sm", color)}>
      <div className="mb-3 bg-white w-10 h-10 rounded-xl flex items-center justify-center shadow-sm">{icon}</div>
      <p className="text-xs text-gray-500 mb-1">{title}</p>
      <p className="text-xl font-bold">{value}</p>
    </div>
  );
}

function Profile({ week, setWeek }: { week: number, setWeek: (w: number) => void }) {
  return (
    <div className="space-y-6">
      <div className="bg-white p-8 rounded-[3rem] text-center border border-rose-50 shadow-sm">
        <div className="w-24 h-24 bg-rose-100 rounded-full mx-auto flex items-center justify-center mb-4 border-4 border-white shadow-md">
          <UserIcon className="text-rose-500 w-12 h-12" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800">ಗರ್ಭಿಣಿ ಮಹಿಳೆ</h2>
        <p className="text-gray-500">ಗ್ರಾಮೀಣ ಆರೋಗ್ಯ ಕೇಂದ್ರ: ಹೊನ್ನಾವರ</p>
      </div>

      <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
        <h3 className="font-bold mb-4">ಗರ್ಭಾವಸ್ಥೆಯ ವಾರವನ್ನು ಬದಲಾಯಿಸಿ</h3>
        <div className="grid grid-cols-5 gap-2">
          {[20, 24, 28, 32, 36].map(w => (
            <button 
              key={w}
              onClick={() => setWeek(w)}
              className={cn(
                "p-3 rounded-xl font-bold transition-all",
                week === w ? "bg-rose-500 text-white scale-110 shadow-lg" : "bg-gray-50 text-gray-400"
              )}
            >
              {w}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 bg-orange-50 rounded-3xl border border-orange-100 flex gap-3">
        <AlertTriangle className="text-orange-500 flex-shrink-0" />
        <p className="text-xs text-orange-800 leading-relaxed">
          ಈ ವಾರವನ್ನು ನಿಮ್ಮ ವೈದ್ಯಕೀಯ ದಾಖಲೆಯಂತೆ (MCH Card) ನಿಖರವಾಗಿ ಆಯ್ಕೆ ಮಾಡಿ.
        </p>
      </div>
    </div>
  );
}
