
import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, Pause, RotateCcw, Coffee, Brain, Settings, CloudRain, 
  Waves, Trees, Wind, X, Volume2, Check, ChevronDown, Flame, 
  Leaf, Coffee as CafeIcon, Loader2, AlertTriangle, RefreshCw
} from 'lucide-react';

type SoundType = 'NONE' | 'RAIN' | 'OCEAN' | 'FOREST' | 'FIRE' | 'CAFE' | 'WIND';

const FocusPage: React.FC = () => {
  const [workTime, setWorkTime] = useState(25);
  const [breakTime, setBreakTime] = useState(5);
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState<'WORK' | 'BREAK'>('WORK');
  const [showSettings, setShowSettings] = useState(false);
  const [activeSound, setActiveSound] = useState<SoundType>('NONE');
  const [volume, setVolume] = useState(0.5);
  const [showSoundMenu, setShowSoundMenu] = useState(false);
  const [isLoadingSound, setIsLoadingSound] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const timerRef = useRef<number | null>(null);
  const playPromiseRef = useRef<Promise<void> | null>(null);

  // روابط صوتية من مصادر CDN عامة وأكثر استقراراً تدعم التكرار (Looping)
  const sounds: Record<SoundType, { url: string; label: string; icon: React.ReactNode }> = {
    'NONE': { url: '', label: 'صامت', icon: null },
    'RAIN': { url: 'https://www.soundjay.com/nature/rain-03.mp3', label: 'مطر غزير', icon: <CloudRain size={20} /> },
    'OCEAN': { url: 'https://www.soundjay.com/nature/ocean-wave-1.mp3', label: 'أمواج هادئة', icon: <Waves size={20} /> },
    'FOREST': { url: 'https://www.soundjay.com/nature/forest-birds-01.mp3', label: 'غابة طبيعية', icon: <Trees size={20} /> },
    'FIRE': { url: 'https://www.soundjay.com/nature/fire-1.mp3', label: 'مدفأة حطب', icon: <Flame size={20} /> },
    'WIND': { url: 'https://www.soundjay.com/nature/wind-01.mp3', label: 'رياح طبيعية', icon: <Wind size={20} /> },
    'CAFE': { url: 'https://www.soundjay.com/misc/sounds/coffee-shop-1.mp3', label: 'ضجيج المقهى', icon: <CafeIcon size={20} /> },
  };

  useEffect(() => {
    return () => {
      const currentAudio = audioRef.current;
      if (currentAudio) {
        currentAudio.pause();
        currentAudio.src = "";
        currentAudio.load();
      }
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  useEffect(() => {
    if (isActive) {
      timerRef.current = window.setInterval(() => {
        if (seconds === 0) {
          if (minutes === 0) {
            handleTimerComplete();
          } else {
            setMinutes(m => m - 1);
            setSeconds(59);
          }
        } else {
          setSeconds(s => s - 1);
        }
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [isActive, minutes, seconds]);

  const handleTimerComplete = () => {
    setIsActive(false);
    if (mode === 'WORK') {
      const logs = JSON.parse(localStorage.getItem('focus_sessions') || '[]');
      logs.push({ date: new Date().toISOString().split('T')[0], minutes: workTime });
      localStorage.setItem('focus_sessions', JSON.stringify(logs));
      
      const score = parseInt(localStorage.getItem('productivity_score') || '0');
      localStorage.setItem('productivity_score', (score + 100).toString());
      window.dispatchEvent(new Event('storage'));
    }
    const nextMode = mode === 'WORK' ? 'BREAK' : 'WORK';
    setMode(nextMode);
    setMinutes(nextMode === 'WORK' ? workTime : breakTime);
    setSeconds(0);
    
    // صوت التنبيه عند الانتهاء
    const alarm = new Audio('https://www.soundjay.com/buttons/beep-07.mp3');
    alarm.play().catch(() => {});
  };

  const playSound = async (type: SoundType) => {
    if (!audioRef.current) return;
    setAudioError(null);

    // 1. انتظار أي عملية تشغيل سابقة لتجنب تعارض الوعود
    if (playPromiseRef.current) {
      try { await playPromiseRef.current; } catch (e) {}
    }

    const el = audioRef.current;
    if (!el) return;

    // 2. إيقاف كامل ومسح المصدر لضمان إعادة تعيين حالة المشغل في المتصفح
    el.pause();
    el.src = "";
    el.load();

    if (activeSound === type && type !== 'NONE') {
      setActiveSound('NONE');
      return;
    }

    if (type === 'NONE') {
      setActiveSound('NONE');
      return;
    }

    setIsLoadingSound(true);
    setActiveSound(type);
    
    // تأخير بسيط جداً للسماح للمتصفح بمعالجة تفريغ المصدر القديم
    setTimeout(async () => {
      try {
        if (!audioRef.current) return;
        audioRef.current.src = sounds[type].url;
        audioRef.current.volume = volume;
        audioRef.current.load();
        
        const playPromise = audioRef.current.play();
        playPromiseRef.current = playPromise;

        if (playPromise !== undefined) {
          await playPromise;
        }
        setIsLoadingSound(false);
      } catch (e: any) {
        if (e.name !== 'AbortError') {
          console.error("Audio playback error:", e);
          setAudioError("عذراً، فشل تحميل الصوت. قد يكون الرابط غير متاح حالياً.");
          setActiveSound('NONE');
          setIsLoadingSound(false);
        }
      }
    }, 50);
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  return (
    <div className="max-w-4xl mx-auto space-y-12 py-8 animate-in fade-in duration-700" dir="rtl">
      <audio 
        ref={audioRef} 
        loop 
        preload="auto" 
        crossOrigin="anonymous"
      />

      <div className="text-center space-y-3">
        <h1 className="text-4xl font-black text-slate-800 tracking-tight">بيئة التركيز المطلق</h1>
        <p className="text-slate-500 font-medium">اختر الصوت الطبيعي الذي يساعدك على الانعزال والإبداع.</p>
      </div>

      <div className="relative">
        <div className={`aspect-square max-w-sm mx-auto rounded-full border-[16px] flex flex-col items-center justify-center transition-all duration-1000 shadow-2xl bg-white relative ${
          mode === 'WORK' ? 'border-blue-600 text-blue-600' : 'border-emerald-500 text-emerald-600'
        }`}>
          <div className="flex items-center gap-2 mb-2 opacity-50">
            {mode === 'WORK' ? <Brain size={28} /> : <Coffee size={28} />}
            <span className="font-black uppercase tracking-widest text-sm">
              {mode === 'WORK' ? 'وقت العمل العميق' : 'استراحة مستحقة'}
            </span>
          </div>
          <h2 className="text-8xl font-black tabular-nums tracking-tighter mb-4">
            {minutes.toString().padStart(2, '0')}:{seconds.toString().padStart(2, '0')}
          </h2>
          <div className="flex gap-6">
            <button 
              onClick={() => setIsActive(!isActive)} 
              className={`w-16 h-16 rounded-3xl flex items-center justify-center shadow-xl transition-all active:scale-90 ${
                mode === 'WORK' ? 'bg-blue-600 text-white shadow-blue-200' : 'bg-emerald-500 text-white shadow-emerald-200'
              }`}
            >
              {isActive ? <Pause size={32} /> : <Play size={32} fill="currentColor" />}
            </button>
            <button 
              onClick={() => { setIsActive(false); setMinutes(mode === 'WORK' ? workTime : breakTime); setSeconds(0); }} 
              className="w-16 h-16 rounded-3xl bg-slate-100 text-slate-500 flex items-center justify-center hover:bg-slate-200 transition-colors"
            >
              <RotateCcw size={28} />
            </button>
          </div>
        </div>

        <div className="flex flex-col items-center gap-8 mt-16">
          <div className="flex justify-center gap-6 flex-wrap w-full">
            <div className="relative w-full max-w-xs">
              <button 
                onClick={() => setShowSoundMenu(!showSoundMenu)} 
                className={`w-full flex items-center justify-between p-6 rounded-[2rem] border transition-all shadow-sm ${
                  activeSound !== 'NONE' 
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg' 
                    : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  {isLoadingSound ? <Loader2 className="animate-spin" size={20} /> : (activeSound !== 'NONE' ? sounds[activeSound].icon : <Volume2 size={20} />)}
                  <span className="font-bold">{activeSound !== 'NONE' ? sounds[activeSound].label : 'اختر صوت الخلفية'}</span>
                </div>
                <ChevronDown size={20} className={`transition-transform ${showSoundMenu ? 'rotate-180' : ''}`} />
              </button>

              {showSoundMenu && (
                <div className="absolute bottom-full mb-4 left-0 right-0 bg-white rounded-[2rem] border border-slate-100 shadow-2xl p-4 grid grid-cols-1 gap-1 z-30 animate-in slide-in-from-bottom-4">
                  {(Object.keys(sounds) as SoundType[]).map((type) => (
                    <button
                      key={type}
                      onClick={() => { playSound(type); setShowSoundMenu(false); }}
                      className={`flex items-center justify-between p-4 rounded-xl transition-all ${
                        activeSound === type ? 'bg-indigo-50 text-indigo-600' : 'hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        {sounds[type].icon || <X size={20} />}
                        <span className="font-bold">{sounds[type].label}</span>
                      </div>
                      {activeSound === type && <Check size={18} strokeWidth={3} />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {activeSound !== 'NONE' && (
              <div className="flex items-center gap-4 bg-white px-8 py-4 rounded-[2rem] border border-slate-100 shadow-sm animate-in fade-in zoom-in">
                <Volume2 size={20} className="text-slate-400" />
                <input 
                  type="range" min="0" max="1" step="0.01" 
                  value={volume} onChange={(e) => setVolume(parseFloat(e.target.value))}
                  className="w-32 accent-indigo-600 h-1.5 bg-slate-100 rounded-full appearance-none cursor-pointer"
                />
              </div>
            )}
          </div>

          {audioError && (
            <div className="flex flex-col items-center gap-3">
              <div className="flex items-center gap-2 text-rose-500 bg-rose-50 px-6 py-3 rounded-2xl border border-rose-100 shadow-sm">
                <AlertTriangle size={18} />
                <span className="text-sm font-bold">{audioError}</span>
              </div>
              <button 
                onClick={() => activeSound !== 'NONE' && playSound(activeSound)}
                className="flex items-center gap-2 text-xs font-black text-slate-400 hover:text-blue-600 transition-colors uppercase tracking-widest"
              >
                <RefreshCw size={14} /> إعادة المحاولة
              </button>
            </div>
          )}

          <button 
            onClick={() => setShowSettings(true)}
            className="flex items-center gap-2 text-slate-400 hover:text-slate-600 font-bold transition-colors"
          >
            <Settings size={18} />
            إعدادات الموقت
          </button>
        </div>
      </div>

      {showSettings && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/40 backdrop-blur-md">
          <div className="bg-white w-full max-w-md rounded-[3rem] p-10 shadow-2xl animate-in zoom-in-95">
            <div className="flex justify-between items-center mb-10">
              <h3 className="text-2xl font-black text-slate-800">إعدادات الجلسة</h3>
              <button onClick={() => setShowSettings(false)} className="text-slate-400 hover:text-slate-600"><X size={28} /></button>
            </div>
            <div className="space-y-8">
              <div className="space-y-4">
                <label className="text-sm font-black text-slate-700 block pr-2">وقت العمل (دقائق)</label>
                <input 
                  type="number" value={workTime} onChange={(e) => setWorkTime(parseInt(e.target.value))}
                  className="w-full bg-slate-50 border-2 border-slate-100 p-5 rounded-2xl focus:ring-4 ring-blue-50 outline-none text-lg font-bold"
                />
              </div>
              <div className="space-y-4">
                <label className="text-sm font-black text-slate-700 block pr-2">وقت الاستراحة (دقائق)</label>
                <input 
                  type="number" value={breakTime} onChange={(e) => setBreakTime(parseInt(e.target.value))}
                  className="w-full bg-slate-50 border-2 border-slate-100 p-5 rounded-2xl focus:ring-4 ring-blue-50 outline-none text-lg font-bold"
                />
              </div>
              <button 
                onClick={() => { setMinutes(mode === 'WORK' ? workTime : breakTime); setSeconds(0); setShowSettings(false); }}
                className="w-full bg-blue-600 text-white py-5 rounded-3xl font-black text-xl shadow-xl hover:bg-blue-700 transition-all"
              >
                حفظ التغييرات
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FocusPage;
