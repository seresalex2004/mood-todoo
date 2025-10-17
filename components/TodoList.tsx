'use client';

import { useEffect, useMemo, useState } from 'react';
import { v4 as uuid } from 'uuid';
import { useLocalStorage } from '@/lib/storage';
import { useMood } from '@/lib/MoodContext';
import { MOODS } from '@/lib/moods';
import { FaPlus, FaTrash, FaCheck } from 'react-icons/fa';

type Todo = {
  id: string;
  text: string;
  done: boolean;
  createdAt: number;
};

export default function TodoList() {
  const { moodKey, mood } = useMood();
  const [todos, setTodos] = useLocalStorage<Todo[]>('todos', []);
  const [input, setInput] = useState('');
  const [filter, setFilter] = useState<'all'|'open'|'done'>('all');

  const addTodo = () => {
    const text = input.trim();
    if (!text) return;
    setTodos([{ id: uuid(), text, done: false, createdAt: Date.now() }, ...todos]);
    setInput('');
  };

  const toggle = (id: string) => setTodos(todos.map(t => t.id===id ? { ...t, done: !t.done } : t));
  const remove = (id: string) => setTodos(todos.filter(t => t.id!==id));
  const clearDone = () => setTodos(todos.filter(t => !t.done));

  const filtered = useMemo(() => {
    if (filter==='open') return todos.filter(t=>!t.done);
    if (filter==='done') return todos.filter(t=>t.done);
    return todos;
  }, [todos, filter]);

  useEffect(()=>{
    // Prefill suggestions if list empty
    if (todos.length===0) {
      const suggestions = MOODS[moodKey].suggestions.map(s => ({
        id: uuid(),
        text: s,
        done: false,
        createdAt: Date.now()
      }));
      setTodos(suggestions);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="space-y-6">
      <div className="card">
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            value={input}
            onChange={(e)=>setInput(e.target.value)}
            onKeyDown={(e)=> e.key==='Enter' && addTodo()}
            placeholder={`Új teendő hozzáadása (${mood.name.toLowerCase()} hangulathoz passzoló ötletek lentebb)`}
            className="flex-1 rounded-xl border border-gray-300 bg-white/70 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black/10"
          />
          <button onClick={addTodo} className="btn-accent flex items-center gap-2 justify-center">
            <FaPlus /> Hozzáadás
          </button>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <button onClick={()=>setFilter('all')} className={`btn-outline ${filter==='all'?'bg-white':''}`}>Összes</button>
          <button onClick={()=>setFilter('open')} className={`btn-outline ${filter==='open'?'bg-white':''}`}>Nyitott</button>
          <button onClick={()=>setFilter('done')} className={`btn-outline ${filter==='done'?'bg-white':''}`}>Kész</button>
          <div className="flex-1"></div>
          <button onClick={clearDone} className="btn-outline">Kész elemek törlése</button>
        </div>
      </div>

      <div className="grid gap-3">
        {filtered.length===0 ? (
          <div className="card text-gray-700">Nincs megjeleníthető teendő.</div>
        ) : filtered.map(t => (
          <div key={t.id} className="card flex items-center gap-3">
            <button onClick={()=>toggle(t.id)} className={`w-8 h-8 rounded-lg grid place-items-center border ${t.done ? 'bg-green-600 text-white border-green-600' : 'bg-white'}`} aria-label="Toggle done">
              {t.done ? <FaCheck /> : ''}
            </button>
            <div className={`flex-1 ${t.done ? 'line-through text-gray-400' : 'text-gray-800'}`}>{t.text}</div>
            <button onClick={()=>remove(t.id)} className="btn-outline" aria-label="Delete"><FaTrash /></button>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="font-semibold mb-2">Ajánlott teendők – {mood.name}</div>
        <div className="flex flex-wrap gap-2">
          {MOODS[moodKey].suggestions.map((s, i)=> (
            <button key={i} onClick={()=>setInput(s)} className="chip-joy hover:brightness-110 transition">{s}</button>
          ))}
        </div>
        <p className="mt-3 text-sm text-gray-600">{MOODS[moodKey].description}</p>
      </div>
    </div>
  );
}
