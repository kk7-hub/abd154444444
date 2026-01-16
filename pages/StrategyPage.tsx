
import React from 'react';
import { Target, Flag, Rocket, ShieldCheck, TrendingUp, ChevronRight, LayoutGrid } from 'lucide-react';

const StrategyPage: React.FC = () => {
  return (
    <div className="space-y-8 animate-in zoom-in-95 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black text-slate-800">التخطيط الاستراتيجي</h1>
          <p className="text-slate-500 mt-1">حول رؤيتك الكبرى إلى خطوات عملية ملموسة</p>
        </div>
        <div className="flex bg-white p-1 rounded-xl border border-slate-200">
          <button className="px-4 py-2 bg-slate-100 text-slate-800 rounded-lg text-sm font-bold">الأهداف OKR</button>
          <button className="px-4 py-2 text-slate-500 rounded-lg text-sm font-bold hover:bg-slate-50">الرؤية والقيم</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Main OKR Board */}
        <div className="lg:col-span-3 space-y-6">
          {[
            { 
              obj: "النمو المهني وتطوير المهارات التقنية", 
              period: "الربع الرابع 2023",
              progress: 65,
              results: [
                { text: "إتمام دورة هندسة البيانات الضخمة", target: 100, current: 80 },
                { text: "بناء 3 مشاريع مفتوحة المصدر", target: 3, current: 2 },
                { text: "قراءة 6 كتب في الإدارة التقنية", target: 6, current: 4 }
              ]
            },
            { 
              obj: "توسيع نطاق التأثير الرقمي", 
              period: "الربع الرابع 2023",
              progress: 35,
              results: [
                { text: "الوصول لـ 10 آلاف متابع مهتم بالتقنية", target: 10000, current: 3500 },
                { text: "نشر 12 مقالاً متخصصاً", target: 12, current: 3 }
              ]
            }
          ].map((okr, idx) => (
            <div key={idx} className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all">
              <div className="flex items-start justify-between mb-8">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider">{okr.period}</span>
                    <span className="text-slate-400 text-xs font-bold">هدف استراتيجي</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-800">{okr.obj}</h3>
                </div>
                <div className="text-right">
                  <span className="text-3xl font-black text-blue-600">{okr.progress}%</span>
                  <div className="w-32 bg-slate-100 h-2 rounded-full mt-2 overflow-hidden">
                    <div className="h-full bg-blue-600 rounded-full" style={{ width: `${okr.progress}%` }}></div>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-2">النتائج الرئيسية (Key Results)</h4>
                {okr.results.map((res, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400">
                      <TrendingUp size={18} />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between mb-1.5">
                        <span className="text-sm font-bold text-slate-700">{res.text}</span>
                        <span className="text-xs text-slate-400">{res.current} / {res.target}</span>
                      </div>
                      <div className="w-full bg-slate-50 h-1.5 rounded-full overflow-hidden">
                        <div className="h-full bg-indigo-500" style={{ width: `${(res.current/res.target)*100}%` }}></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Vision Sidebar */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-[2rem] text-white h-full shadow-xl">
             <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mb-6">
               <Rocket size={24} className="text-blue-400" />
             </div>
             <h3 className="text-lg font-black mb-4">بيان الرؤية</h3>
             <p className="text-slate-300 text-sm leading-relaxed mb-8 italic">
               "أن أكون مرجعاً عالمياً في حلول الذكاء الاصطناعي التي تخدم الإنسانية، مع الحفاظ على توازن الحياة والنمو المستمر."
             </p>

             <div className="space-y-4">
               <h4 className="text-xs font-black text-blue-400 uppercase tracking-widest">القيم الأساسية</h4>
               {[
                 { n: 'النزاهة', i: <ShieldCheck size={16} /> },
                 { n: 'التعلم المستمر', i: <Target size={16} /> },
                 { n: 'التأثير المجتمعي', i: <Flag size={16} /> }
               ].map(val => (
                 <div key={val.n} className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-colors">
                   <div className="text-blue-400">{val.i}</div>
                   <span className="text-sm font-bold">{val.n}</span>
                 </div>
               ))}
             </div>

             <div className="mt-12 p-4 bg-blue-500/10 rounded-2xl border border-blue-500/20">
               <p className="text-[10px] text-blue-400 font-bold mb-2 uppercase tracking-tighter">الخطة الخمسية</p>
               <div className="flex justify-between items-center">
                 <span className="text-xs font-bold">تحقيق الاستقلال المالي</span>
                 <ChevronRight size={14} />
               </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StrategyPage;
