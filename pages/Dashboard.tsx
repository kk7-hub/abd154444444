
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Activity, Award, CheckCircle2, Timer, Zap, Flame, Coffee } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { getDailyInspiration } from '../services/geminiService.ts';

const Dashboard: React.FC = () => {
  const [inspiration, setInspiration] = useState<string>('جارٍ تحميل نصيحتك الذكية...');
  const [stats, setStats] = useState({ 
    tasksDone: 0, 
    tasksTotal: 0, 
    habitsActive: 0, 
    focusMinutes: 0, 
    score: 0 
  });
  const [greeting, setGreeting] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    getDailyInspiration().then(setInspiration);
    
    const loadStats = () => {
      const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
      const habits = JSON.parse(localStorage.getItem('habits') || '[]');
      const focusLogs = JSON.parse(localStorage.getItem('focus_sessions') || '[]');
      const score = parseInt(localStorage.getItem('productivity_score') || '0');
      
      const totalFocus = focusLogs.reduce((acc: number, log: any) => acc + log.minutes, 0);

      setStats({
        tasksDone: tasks.filter((t: any) => t.status === 'DONE').length,
        tasksTotal: tasks.length,
        habitsActive: habits.length,
        focusMinutes: totalFocus,
        score: score
      });
    };

    loadStats();
    window.addEventListener('storage', loadStats);

    const hour = new Date().getHours();
    if (hour < 12) setGreeting('صباح الخير والإنتاجية');
    else if (hour < 18) setGreeting('طاب مساؤك، كيف حال إنجازاتك؟');
    else setGreeting('مساء الهمة، استعرض ما حققته اليوم');

    return () => window.removeEventListener('storage', loadStats);
  }, []);

  const energyData = [
    { time: '08:00', level: 85 }, { time: '10:00', level: 98 }, { time: '12:00', level: 75 },
    { time: '14:00', level: 60 }, { time: '16:00', level: 72 }, { time: '18:00', level: 45 },
    { time: '20:00', level: 30 },
  ];

  return (
    <div className="space-y-10 animate-in fade-in duration-700" dir="rtl">
      <div className="bg-gradient-to-br from-indigo-700 via-blue-600 to-indigo-900 p-10 rounded-[3rem] text-white relative overflow-hidden shadow-2xl">
        <div className="absolute -right-20 -top-20 opacity-10 scale-150 rotate-45 pointer-events-none text-white"><Zap size={400} /></div>
        <div className="relative z-10 max-w-3xl">
          <h1 className="text-4xl font-black mb-4">{greeting} 👋</h1>
          <div className="bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/20 mb-8 max-w-xl">
             <p className="text-blue-50 text-xl leading-relaxed font-medium italic">"{inspiration}"</p>
          </div>
          <div className="flex gap-6">
            <button onClick={() => navigate('/focus')} className="bg-white text-blue-700 px-10 py-4 rounded-2xl font-black shadow-xl hover:-translate-y-1 transition-all flex items-center gap-3">
              <Timer size={22} /> ابدأ التركيز
            </button>
            <button onClick={() => navigate('/tasks')} className="bg-blue-800/40 hover:bg-blue-800/60 backdrop-blur-md border border-white/20 px-10 py-4 rounded-2xl font-bold transition-all">إدارة المهام</button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          { label: 'المهام المنجزة', val: `${stats.tasksDone}/${stats.tasksTotal}`, icon: <CheckCircle2 size={24} />, color: 'blue' },
          { label: 'ساعات التركيز', val: `${(stats.focusMinutes / 60).toFixed(1)} س`, icon: <Timer size={24} />, color: 'purple' },
          { label: 'العادات النشطة', val: stats.habitsActive, icon: <Flame size={24} />, color: 'orange' },
          { label: 'نقاط الإنجاز', val: stats.score.toLocaleString(), icon: <Award size={24} />, color: 'emerald' },
        ].map((s, i) => (
          <div key={i} className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm flex items-center justify-between hover:shadow-md transition-all">
            <div>
              <p className="text-slate-400 text-xs font-black uppercase mb-1 tracking-widest">{s.label}</p>
              <h3 className="text-3xl font-black text-slate-800">{s.val}</h3>
            </div>
            <div className={`p-5 bg-${s.color}-50 text-${s.color}-600 rounded-2xl`}>{s.icon}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-10">
            <h3 className="text-2xl font-black text-slate-800 flex items-center gap-3"><Activity className="text-rose-500" /> تحليل الطاقة</h3>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={energyData}>
                <defs>
                  <linearGradient id="colorEnergy" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 'bold'}} dy={10} />
                <Tooltip />
                <Area type="monotone" dataKey="level" stroke="#3b82f6" strokeWidth={5} fill="url(#colorEnergy)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-slate-900 p-10 rounded-[2.5rem] text-white shadow-2xl flex flex-col justify-between">
          <div>
            <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center mb-8"><Coffee size={28} /></div>
            <h3 className="text-2xl font-black mb-4">نصيحة اليوم</h3>
            <p className="text-slate-300 text-lg leading-relaxed">
              بناءً على وتيرة عملك، ننصحك بالتركيز على أهم مهمتين في قائمتك الآن وتأجيل الباقي حتى الغد.
            </p>
          </div>
          <button onClick={() => navigate('/analytics')} className="mt-10 w-full py-4 bg-white text-slate-900 rounded-2xl font-black hover:bg-blue-50 transition-all shadow-xl">التحليلات التفصيلية</button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;