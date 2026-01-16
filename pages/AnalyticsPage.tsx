
import React, { useState, useEffect } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, AreaChart, Area 
} from 'recharts';
import { TrendingUp, CheckCircle, Flame, Clock, PieChart as PieIcon, Activity, ArrowUpRight } from 'lucide-react';

const AnalyticsPage: React.FC = () => {
  const [focusData, setFocusData] = useState<any[]>([]);
  const [stats, setStats] = useState({ done: 0, total: 0, score: 0, focusTime: 0 });

  useEffect(() => {
    const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    const focusLogs = JSON.parse(localStorage.getItem('focus_sessions') || '[]');
    const score = parseInt(localStorage.getItem('productivity_score') || '0');

    // Prepare chart data (group by date)
    const grouped = focusLogs.reduce((acc: any, curr: any) => {
      acc[curr.date] = (acc[curr.date] || 0) + curr.minutes;
      return acc;
    }, {});

    const chartData = Object.keys(grouped).map(date => ({
      date,
      minutes: grouped[date]
    })).slice(-7); // Last 7 days

    setFocusData(chartData);
    setStats({
      done: tasks.filter((t: any) => t.status === 'DONE').length,
      total: tasks.length,
      score: score,
      focusTime: focusLogs.reduce((acc: number, curr: any) => acc + curr.minutes, 0)
    });
  }, []);

  const categoryData = [
    { name: 'إنجاز مهام', value: 40, color: '#2563eb' },
    { name: 'عادات', value: 30, color: '#10b981' },
    { name: 'تركيز عميق', value: 30, color: '#8b5cf6' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500 max-w-6xl mx-auto pb-12 text-right" dir="rtl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-800">تحليلات الأداء</h1>
          <p className="text-slate-500 mt-1">نظرة شاملة على ما حققته مؤخراً.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'معدل الإنجاز', value: `${stats.total > 0 ? Math.round((stats.done / stats.total) * 100) : 0}%`, icon: <CheckCircle className="text-blue-600" />, color: 'bg-blue-50' },
          { label: 'ساعات التركيز', value: `${(stats.focusTime / 60).toFixed(1)} س`, icon: <Clock className="text-indigo-600" />, color: 'bg-indigo-50' },
          { label: 'إجمالي المهام', value: stats.total, icon: <Activity className="text-emerald-600" />, color: 'bg-emerald-50' },
          { label: 'مستوى النقاط', value: stats.score.toLocaleString(), icon: <Flame className="text-orange-600" />, color: 'bg-orange-50' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-[10px] font-black uppercase mb-1">{stat.label}</p>
              <h3 className="text-2xl font-black text-slate-800">{stat.value}</h3>
            </div>
            <div className={`p-4 rounded-2xl ${stat.color}`}>{stat.icon}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
          <h3 className="text-xl font-bold text-slate-800 mb-10 flex items-center gap-2"><TrendingUp className="text-blue-600" /> دقائق التركيز اليومية</h3>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={focusData}>
                <defs>
                  <linearGradient id="colorMin" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10}} />
                <YAxis hide />
                <Tooltip />
                <Area type="monotone" dataKey="minutes" stroke="#3b82f6" strokeWidth={4} fill="url(#colorMin)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col">
          <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2"><PieIcon className="text-indigo-600" /> توزيع التقدم</h3>
          <div className="flex-1 h-[250px] relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={categoryData} cx="50%" cy="50%" innerRadius={65} outerRadius={85} paddingAngle={10} dataKey="value">
                  {categoryData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
               <span className="text-2xl font-black text-slate-800">100%</span>
            </div>
          </div>
          <div className="space-y-3 mt-8">
            {categoryData.map((item, i) => (
              <div key={i} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <span className="text-slate-600 font-bold">{item.name}</span>
                </div>
                <span className="text-slate-800 font-black">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;
