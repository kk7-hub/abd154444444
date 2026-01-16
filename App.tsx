
import React from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  CheckSquare, 
  Zap, 
  Flame,
  Lightbulb,
  BrainCircuit,
  PieChart,
  Timer
} from 'lucide-react';

import Dashboard from './pages/Dashboard.tsx';
import TasksPage from './pages/TasksPage.tsx';
import HabitsPage from './pages/HabitsPage.tsx';
import FocusPage from './pages/FocusPage.tsx';
import AnalyticsPage from './pages/AnalyticsPage.tsx';

const SidebarItem: React.FC<{ to: string; icon: React.ReactNode; label: string }> = ({ to, icon, label }) => {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link
      to={to}
      className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
        isActive 
          ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' 
          : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
      }`}
    >
      {icon}
      <span className="font-semibold">{label}</span>
    </Link>
  );
};

const Sidebar = () => (
  <aside className="w-64 h-screen bg-white border-l border-slate-200 sticky top-0 flex flex-col p-6 overflow-y-auto hidden md:flex">
    <div className="flex items-center gap-3 mb-10 px-2">
      <div className="w-10 h-10 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center text-white">
        <Zap size={24} />
      </div>
      <h1 className="text-xl font-bold bg-gradient-to-r from-blue-700 to-indigo-700 bg-clip-text text-transparent">إنتيلي فلو</h1>
    </div>

    <nav className="flex-1 space-y-2">
      <SidebarItem to="/" icon={<LayoutDashboard size={20} />} label="لوحة القيادة" />
      <SidebarItem to="/tasks" icon={<CheckSquare size={20} />} label="المهام والمشاريع" />
      <SidebarItem to="/focus" icon={<Timer size={20} />} label="جلسة التركيز" />
      <SidebarItem to="/habits" icon={<Flame size={20} />} label="تتبع العادات" />
      <SidebarItem to="/analytics" icon={<PieChart size={20} />} label="التحليلات" />
    </nav>

    <div className="mt-auto pt-6 border-t border-slate-100">
      <div className="bg-blue-50 p-4 rounded-2xl relative overflow-hidden group">
        <Lightbulb className="absolute -right-2 -bottom-2 text-blue-200 w-16 h-16 group-hover:scale-110 transition-transform" />
        <p className="text-xs font-bold text-blue-600 mb-1 uppercase tracking-wider">نصيحة ذكية</p>
        <p className="text-xs text-blue-800 relative z-10 leading-relaxed">
          جميع بياناتك تُحفظ تلقائياً في متصفحك المحلي لضمان الخصوصية والاستمرارية.
        </p>
      </div>
    </div>
  </aside>
);

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="flex min-h-screen bg-slate-50 font-['Cairo']">
        <Sidebar />
        <main className="flex-1 overflow-y-auto custom-scrollbar">
          <header className="h-16 border-b border-slate-200 bg-white/80 backdrop-blur-md sticky top-0 z-20 flex items-center justify-between px-8">
            <div className="flex items-center gap-4">
              <h2 className="text-lg font-bold text-slate-700">مساحة عملك الذكية</h2>
            </div>
            <div className="flex items-center gap-4">
              <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors">
                <BrainCircuit size={20} />
              </button>
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 border border-slate-200 flex items-center justify-center overflow-hidden">
                <img src="https://picsum.photos/32/32" alt="Avatar" />
              </div>
            </div>
          </header>

          <div className="p-8">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/tasks" element={<TasksPage />} />
              <Route path="/focus" element={<FocusPage />} />
              <Route path="/habits" element={<HabitsPage />} />
              <Route path="/analytics" element={<AnalyticsPage />} />
              <Route path="*" element={<div className="text-center py-20 text-slate-400 font-bold">عذراً، الصفحة غير موجودة.</div>} />
            </Routes>
          </div>
        </main>
      </div>
    </HashRouter>
  );
};

export default App;