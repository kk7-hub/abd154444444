
import React, { useState, useEffect } from 'react';
import { Flame, Trophy, Calendar, Plus, Zap, Check, X, Trash2 } from 'lucide-react';

interface HabitItem {
  id: string;
  name: string;
  streak: number;
  completedDays: boolean[]; // 7 days (Sat to Fri)
  color: string;
}

const COLOR_OPTIONS = [
  { name: 'أزرق', value: 'bg-blue-600' },
  { name: 'وردي', value: 'bg-rose-500' },
  { name: 'بنفسجي', value: 'bg-indigo-600' },
  { name: 'أخضر', value: 'bg-emerald-500' },
  { name: 'برتقالي', value: 'bg-orange-500' },
];

const HabitCard: React.FC<{ habit: HabitItem; onToggle: (idx: number) => void; onDelete: () => void }> = ({ habit, onToggle, onDelete }) => (
  <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all group relative">
    <button 
      onClick={onDelete}
      className="absolute top-6 left-6 text-slate-200 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-all p-2"
    >
      <Trash2 size={18} />
    </button>
    
    <div className="flex justify-between items-start mb-8">
      <div className="flex items-center gap-4">
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-xl ${habit.color} group-hover:scale-110 transition-transform`}>
          <Zap size={28} />
        </div>
        <div className="text-right">
          <h4 className="font-black text-xl text-slate-800">{habit.name}</h4>
          <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-0.5">عادة يومية</p>
        </div>
      </div>
      <div className="flex flex-col items-end">
        <div className="flex items-center gap-1.5 text-orange-500 font-black text-xl">
          <Flame size={24} fill="currentColor" />
          {habit.streak}
        </div>
        <span className="text-[10px] text-slate-400 font-black tracking-tighter">يوم متواصل</span>
      </div>
    </div>

    <div className="grid grid-cols-7 gap-3">
      {['س', 'ح', 'ن', 'ث', 'ر', 'خ', 'ج'].map((day, i) => (
        <div key={i} className="flex flex-col items-center gap-2">
          <span className="text-[10px] text-slate-400 font-black">{day}</span>
          <button 
            onClick={() => onToggle(i)}
            className={`w-full aspect-square rounded-2xl flex items-center justify-center transition-all active:scale-90 ${
              habit.completedDays[i] ? habit.color + ' text-white shadow-lg shadow-current/20' : 'bg-slate-50 text-slate-200 border border-slate-100 hover:border-slate-300'
            }`}
          >
            {habit.completedDays[i] ? <Check size={18} strokeWidth={4} /> : <Calendar size={16} />}
          </button>
        </div>
      ))}
    </div>
  </div>
);

const HabitsPage: React.FC = () => {
  const [habits, setHabits] = useState<HabitItem[]>([]);
  const [score, setScore] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newHabitName, setNewHabitName] = useState('');
  const [selectedColor, setSelectedColor] = useState(COLOR_OPTIONS[0].value);

  // تحميل البيانات عند التحميل الأول فقط
  useEffect(() => {
    try {
      const savedHabits = localStorage.getItem('habits');
      const savedScore = localStorage.getItem('productivity_score');
      
      if (savedHabits) {
        setHabits(JSON.parse(savedHabits));
      } else {
        const initial = [
          { id: '1', name: 'القراءة اليومية', streak: 0, completedDays: [false, false, false, false, false, false, false], color: 'bg-blue-600' },
          { id: '2', name: 'التمارين الصباحية', streak: 0, completedDays: [false, false, false, false, false, false, false], color: 'bg-rose-500' }
        ];
        setHabits(initial);
        localStorage.setItem('habits', JSON.stringify(initial));
      }
      
      if (savedScore) {
        setScore(parseInt(savedScore));
      }
    } catch (e) {
      console.error("Storage error", e);
    }
  }, []);

  // وظيفة حفظ مشتركة
  const updateStore = (updatedHabits: HabitItem[], updatedScore: number) => {
    setHabits(updatedHabits);
    setScore(updatedScore);
    localStorage.setItem('habits', JSON.stringify(updatedHabits));
    localStorage.setItem('productivity_score', updatedScore.toString());
    window.dispatchEvent(new Event('storage'));
  };

  const toggleDay = (habitId: string, dayIdx: number) => {
    let newScore = score;
    const updatedHabits = habits.map(h => {
      if (h.id === habitId) {
        const newDays = [...h.completedDays];
        newDays[dayIdx] = !newDays[dayIdx];
        
        let newStreak = h.streak;
        if (newDays[dayIdx]) {
          newScore += 50;
          newStreak += 1;
        } else {
          newScore = Math.max(0, newScore - 50);
          newStreak = Math.max(0, newStreak - 1);
        }
        
        return { ...h, completedDays: newDays, streak: newStreak };
      }
      return h;
    });
    updateStore(updatedHabits, newScore);
  };

  const addHabit = () => {
    if (!newHabitName.trim()) return;
    const newHabit: HabitItem = {
      id: Date.now().toString(),
      name: newHabitName,
      streak: 0,
      completedDays: [false, false, false, false, false, false, false],
      color: selectedColor
    };
    updateStore([...habits, newHabit], score);
    setNewHabitName('');
    setIsModalOpen(false);
  };

  const deleteHabit = (id: string) => {
    updateStore(habits.filter(h => h.id !== id), score);
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500 max-w-6xl mx-auto" dir="rtl">
      <div className="flex items-center justify-between">
        <div className="text-right">
          <h1 className="text-4xl font-black text-slate-800 tracking-tight">بناء العادات</h1>
          <p className="text-slate-500 mt-1 font-medium">الانضباط الصغير يومياً يقود لنتائج مذهلة سنوياً.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-3 bg-slate-900 text-white px-8 py-4 rounded-2xl font-black shadow-xl hover:-translate-y-1 transition-all"
        >
          <Plus size={24} /> عادة جديدة
        </button>
      </div>

      <div className="bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 p-10 rounded-[3rem] text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl relative overflow-hidden">
        <div className="absolute right-0 bottom-0 opacity-10 scale-150 pointer-events-none"><Trophy size={200} /></div>
        <div className="flex items-center gap-8 relative z-10 text-right">
          <div className="p-6 bg-white/20 backdrop-blur-md rounded-[2rem] border border-white/30">
            <Trophy size={48} className="text-yellow-300 drop-shadow-lg" />
          </div>
          <div>
            <h3 className="text-3xl font-black mb-1">نقاط الخبرة 🏆</h3>
            <p className="text-emerald-50 text-lg opacity-90 font-medium">كل عادة تنجزها تمنحك 50 نقطة خبرة لزيادة مستواك.</p>
          </div>
        </div>
        <div className="bg-white/10 px-10 py-5 rounded-3xl text-center backdrop-blur-md border border-white/20 relative z-10 min-w-[150px]">
           <p className="text-xs font-black uppercase opacity-70 tracking-widest mb-1">الرصيد الكلي</p>
           <p className="text-4xl font-black text-white">{score.toLocaleString()}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {habits.map(habit => (
          <HabitCard 
            key={habit.id} 
            habit={habit} 
            onToggle={(idx) => toggleDay(habit.id, idx)} 
            onDelete={() => deleteHabit(habit.id)} 
          />
        ))}
        <div 
          onClick={() => setIsModalOpen(true)} 
          className="border-3 border-dashed border-slate-200 rounded-[3rem] flex flex-col items-center justify-center p-12 text-slate-300 hover:border-blue-400 hover:text-blue-500 transition-all cursor-pointer group bg-white/50"
        >
          <Plus size={32} className="mb-4 group-hover:scale-110 transition-transform" />
          <p className="font-black text-lg">أضف عادة جديدة</p>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/40 backdrop-blur-md">
          <div className="bg-white w-full max-w-md rounded-[3rem] p-10 shadow-2xl animate-in zoom-in-95 text-right">
            <div className="flex justify-between items-center mb-10">
              <h3 className="text-2xl font-black text-slate-800">إنشاء عادة</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600"><X size={28} /></button>
            </div>
            <div className="space-y-8">
              <div className="space-y-3">
                <label className="text-sm font-black text-slate-700 pr-2">اسم العادة</label>
                <input 
                  type="text" 
                  value={newHabitName} 
                  onChange={(e) => setNewHabitName(e.target.value)} 
                  placeholder="مثال: الرياضة، القراءة..." 
                  className="w-full bg-slate-50 border-2 border-slate-100 p-5 rounded-2xl focus:ring-4 ring-blue-50 outline-none text-lg font-bold" 
                />
              </div>
              <div className="space-y-3">
                <label className="text-sm font-black text-slate-700 pr-2">اختر لوناً</label>
                <div className="flex gap-3">
                  {COLOR_OPTIONS.map((c) => (
                    <button 
                      key={c.value} 
                      onClick={() => setSelectedColor(c.value)} 
                      className={`w-12 h-12 rounded-xl border-4 transition-all ${c.value} ${
                        selectedColor === c.value ? 'border-slate-800 scale-110 shadow-lg' : 'border-transparent'
                      }`} 
                    />
                  ))}
                </div>
              </div>
              <button 
                onClick={addHabit} 
                className="w-full bg-blue-600 text-white py-5 rounded-3xl font-black text-xl shadow-xl hover:bg-blue-700 transition-all"
              >
                تثبيت العادة الآن
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HabitsPage;
