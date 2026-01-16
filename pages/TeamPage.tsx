
import React from 'react';
import { Users, MessageSquare, MoreVertical, Plus, Hash, Briefcase, ChevronRight } from 'lucide-react';

const KanbanColumn: React.FC<{ title: string; count: number; color: string }> = ({ title, count, color }) => (
  <div className="flex-1 min-w-[300px] flex flex-col h-full">
    <div className="flex items-center justify-between mb-4 px-2">
      <div className="flex items-center gap-2">
        <div className={`w-2 h-2 rounded-full ${color}`}></div>
        <h4 className="font-bold text-slate-800">{title}</h4>
        <span className="bg-slate-200 text-slate-500 text-[10px] font-black px-2 py-0.5 rounded-full">{count}</span>
      </div>
      <button className="text-slate-400 hover:text-slate-600"><Plus size={18} /></button>
    </div>
    
    <div className="bg-slate-100/50 p-3 rounded-[1.5rem] flex-1 space-y-3 overflow-y-auto custom-scrollbar min-h-[500px]">
      {[1, 2].map(i => (
        <div key={i} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200/50 hover:shadow-md transition-all cursor-pointer group">
          <div className="flex justify-between items-start mb-3">
            <span className="bg-blue-50 text-blue-600 text-[10px] font-black px-2 py-0.5 rounded-lg border border-blue-100 uppercase">عاجل</span>
            <button className="opacity-0 group-hover:opacity-100 transition-opacity text-slate-300"><MoreVertical size={16} /></button>
          </div>
          <h5 className="font-bold text-sm text-slate-800 mb-4 leading-relaxed">تحسين تجربة العميل عند الدفع الإلكتروني</h5>
          <div className="flex justify-between items-center pt-3 border-t border-slate-50">
            <div className="flex -space-x-2 rtl:space-x-reverse">
              <img src="https://picsum.photos/24/24?1" className="w-6 h-6 rounded-full border-2 border-white" alt="" />
              <img src="https://picsum.photos/24/24?2" className="w-6 h-6 rounded-full border-2 border-white" alt="" />
            </div>
            <div className="flex items-center gap-1.5 text-slate-400 text-[10px] font-bold">
              <MessageSquare size={12} />
              4 تعليقات
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const TeamPage: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500 h-full">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg">
            <Users size={24} />
          </div>
          <div>
            <h1 className="text-3xl font-black text-slate-800">مساحة عمل الفريق</h1>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-emerald-500 text-xs font-bold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                8 أعضاء متصلون الآن
              </span>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="bg-white border border-slate-200 text-slate-700 px-6 py-2.5 rounded-xl font-bold hover:bg-slate-50 transition-all">إدارة الفريق</button>
          <button className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-bold shadow-lg shadow-indigo-200 hover:-translate-y-0.5 transition-all">مساحة جديدة</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 h-full">
        {/* Workspace Sidebar */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm">
             <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">القنوات والفرق</h3>
             <div className="space-y-1">
               {[
                 { n: 'عام', i: <Hash size={18} /> },
                 { n: 'فريق التصميم', i: <Briefcase size={18} /> },
                 { n: 'التطوير البرمجي', i: <Briefcase size={18} /> },
                 { n: 'التسويق والمبيعات', i: <Briefcase size={18} /> }
               ].map(chan => (
                 <button key={chan.n} className="w-full flex items-center justify-between p-3 text-slate-600 font-bold text-sm hover:bg-slate-50 rounded-xl transition-all group">
                   <div className="flex items-center gap-3">
                     <span className="text-slate-400 group-hover:text-indigo-500 transition-colors">{chan.i}</span>
                     {chan.n}
                   </div>
                   <ChevronRight size={14} className="opacity-0 group-hover:opacity-100" />
                 </button>
               ))}
             </div>
          </div>

          <div className="bg-indigo-50 p-6 rounded-[2rem] border border-indigo-100">
             <h4 className="font-black text-indigo-900 mb-2">توازن حمل العمل</h4>
             <p className="text-xs text-indigo-700 leading-relaxed mb-4 italic">
               أحمد لديه مهام فوق طاقته بنسبة 120%، بينما سارة لديها 40% فقط.
             </p>
             <button className="w-full bg-indigo-600 text-white py-2.5 rounded-xl text-xs font-black">إعادة توزيع المهام ذكياً</button>
          </div>
        </div>

        {/* Kanban Board */}
        <div className="lg:col-span-3 overflow-x-auto pb-8">
          <div className="flex gap-6 min-w-[900px]">
            <KanbanColumn title="المستودع" count={12} color="bg-slate-400" />
            <KanbanColumn title="قيد التنفيذ" count={5} color="bg-blue-500" />
            <KanbanColumn title="قيد المراجعة" count={3} color="bg-amber-500" />
            <KanbanColumn title="مكتمل" count={42} color="bg-emerald-500" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamPage;
