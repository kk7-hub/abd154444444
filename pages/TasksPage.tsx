
import React, { useState, useEffect } from 'react';
import { Plus, CheckCircle2, Circle, Trash2, X, AlertCircle, Sparkles, Clock, Calendar as CalendarIcon } from 'lucide-react';
import { Task, TaskPriority, TaskStatus } from '../types.ts';
import { getSmartPrioritization } from '../services/geminiService.ts';

const TasksPage: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDate, setNewTaskDate] = useState(new Date().toISOString().split('T')[0]);
  const [newTaskPriority, setNewTaskPriority] = useState<TaskPriority>(TaskPriority.MEDIUM);
  const [activeTab, setActiveTab] = useState<'ALL' | 'TODO' | 'DONE'>('ALL');
  const [isOptimizing, setIsOptimizing] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('tasks');
    if (saved) setTasks(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
    window.dispatchEvent(new Event('storage'));
  }, [tasks]);

  const toggleStatus = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, status: t.status === TaskStatus.DONE ? TaskStatus.TODO : TaskStatus.DONE } : t));
  };

  const addTask = () => {
    if (!newTaskTitle.trim()) return;
    const task: Task = {
      id: Date.now().toString(),
      title: newTaskTitle,
      status: TaskStatus.TODO,
      priority: newTaskPriority,
      dueDate: newTaskDate,
      estimatedTime: 30
    };
    setTasks([task, ...tasks]);
    setNewTaskTitle('');
    setNewTaskDate(new Date().toISOString().split('T')[0]);
    setIsModalOpen(false);
  };

  const optimizePriorities = async () => {
    setIsOptimizing(true);
    const result = await getSmartPrioritization(tasks.filter(t => t.status === TaskStatus.TODO));
    if (result) {
      const updatedTasks = tasks.map(t => {
        const suggestion = result.find((s: any) => s.taskId === t.id);
        return suggestion ? { ...t, priority: suggestion.suggestedPriority as TaskPriority } : t;
      });
      setTasks(updatedTasks);
    }
    setIsOptimizing(false);
  };

  const filtered = tasks.filter(t => activeTab === 'ALL' || t.status === activeTab);

  return (
    <div className="max-w-5xl mx-auto space-y-10" dir="rtl">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-800 tracking-tight">قائمة المهام الشخصية</h1>
          <p className="text-slate-500 font-medium mt-1">نظم يومك وحقق أهدافك بكفاءة عالية.</p>
        </div>
        <div className="flex gap-4">
           <button 
            onClick={optimizePriorities}
            disabled={isOptimizing || tasks.length === 0}
            className="flex items-center gap-2 bg-indigo-50 text-indigo-700 px-6 py-4 rounded-2xl font-bold border border-indigo-100 hover:bg-indigo-100 transition-all disabled:opacity-50"
          >
            <Sparkles size={20} className={isOptimizing ? 'animate-pulse' : ''} />
            {isOptimizing ? 'جارٍ التحليل...' : 'ترتيب ذكي'}
          </button>
          <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-3 bg-blue-600 text-white px-8 py-4 rounded-2xl font-black shadow-xl shadow-blue-200 hover:-translate-y-1 transition-all">
            <Plus size={24} /> مهمة جديدة
          </button>
        </div>
      </div>

      <div className="flex border-b-2 border-slate-100 gap-10">
        {['ALL', 'TODO', 'DONE'].map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab as any)} className={`pb-5 px-2 font-black text-lg transition-all relative ${activeTab === tab ? 'text-blue-600' : 'text-slate-400'}`}>
            {tab === 'ALL' ? 'كل المهام' : tab === 'TODO' ? 'قيد الإنجاز' : 'المكتملة'}
            {activeTab === tab && <div className="absolute bottom-[-2px] left-0 right-0 h-1 bg-blue-600 rounded-full" />}
          </button>
        ))}
      </div>

      <div className="grid gap-4">
        {filtered.length === 0 ? (
          <div className="py-20 text-center bg-white rounded-[3rem] border-2 border-dashed border-slate-100">
             <AlertCircle size={48} className="mx-auto text-slate-200 mb-4" />
             <p className="text-slate-400 font-bold">لا يوجد مهام هنا حالياً. ابدأ بإضافة واحدة!</p>
          </div>
        ) : (
          filtered.map(task => (
            <div key={task.id} className="group bg-white p-6 rounded-[2.5rem] border border-slate-100 flex items-center gap-6 hover:shadow-xl hover:border-blue-100 transition-all">
              <button onClick={() => toggleStatus(task.id)} className={`transition-colors ${task.status === TaskStatus.DONE ? 'text-emerald-500' : 'text-slate-200 hover:text-blue-500'}`}>
                {task.status === TaskStatus.DONE ? <CheckCircle2 size={32} /> : <Circle size={32} />}
              </button>
              <div className="flex-1 text-right">
                <h4 className={`text-xl font-bold ${task.status === TaskStatus.DONE ? 'text-slate-300 line-through' : 'text-slate-800'}`}>{task.title}</h4>
                <div className="flex gap-6 mt-3 text-xs font-black">
                  <span className="flex items-center gap-1.5 text-slate-400"><CalendarIcon size={14} /> {task.dueDate}</span>
                  <span className="flex items-center gap-1.5 text-slate-400"><Clock size={14} /> {task.estimatedTime} دقيقة</span>
                  <span className={`px-4 py-1 rounded-full border-2 ${
                    task.priority === 'CRITICAL' ? 'bg-rose-50 border-rose-100 text-rose-600' : 
                    task.priority === 'HIGH' ? 'bg-orange-50 border-orange-100 text-orange-600' :
                    'bg-slate-50 border-slate-100 text-slate-500'
                  }`}>{task.priority}</span>
                </div>
              </div>
              <button onClick={() => setTasks(tasks.filter(t => t.id !== task.id))} className="text-slate-300 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-all p-3"><Trash2 size={24} /></button>
            </div>
          ))
        )}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/40 backdrop-blur-md">
          <div className="bg-white w-full max-w-lg rounded-[3rem] p-10 shadow-2xl animate-in zoom-in-95">
            <div className="flex justify-between items-center mb-8"><h2 className="text-3xl font-black text-slate-800">إضافة مهمة جديدة</h2><button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600"><X size={32} /></button></div>
            <div className="space-y-8">
              <div className="space-y-2 text-right">
                <label className="text-sm font-black text-slate-700 block pr-2">عنوان المهمة</label>
                <input value={newTaskTitle} onChange={e => setNewTaskTitle(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 p-5 rounded-2xl focus:ring-4 ring-blue-50 outline-none transition-all text-lg font-bold" placeholder="ما الذي تريد إنجازه؟" />
              </div>
              
              <div className="space-y-2 text-right">
                <label className="text-sm font-black text-slate-700 block pr-2">تاريخ الاستحقاق</label>
                <div className="relative">
                  <input 
                    type="date" 
                    value={newTaskDate} 
                    onChange={e => setNewTaskDate(e.target.value)} 
                    className="w-full bg-slate-50 border-2 border-slate-100 p-5 rounded-2xl focus:ring-4 ring-blue-50 outline-none transition-all text-lg font-bold appearance-none cursor-pointer" 
                  />
                  <CalendarIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={24} />
                </div>
              </div>

              <div className="space-y-2 text-right">
                <label className="text-sm font-black text-slate-700 block pr-2">الأولوية</label>
                <div className="grid grid-cols-2 gap-3">
                  {['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'].map(p => (
                    <button key={p} onClick={() => setNewTaskPriority(p as any)} className={`py-4 rounded-2xl border-2 text-sm font-black transition-all ${newTaskPriority === p ? 'bg-slate-900 text-white border-slate-900 shadow-xl' : 'bg-white text-slate-400 border-slate-100 hover:border-slate-300'}`}>{p}</button>
                  ))}
                </div>
              </div>
              <button onClick={addTask} className="w-full bg-blue-600 text-white py-5 rounded-3xl font-black text-xl shadow-2xl shadow-blue-200 hover:bg-blue-700 transition-all">إضافة المهمة الآن</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TasksPage;