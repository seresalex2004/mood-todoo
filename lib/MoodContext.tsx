'use client';

import React, { createContext, useContext, useEffect } from 'react';
import { useLocalStorage } from './storage';
import { DEFAULT_MOOD, MOODS, MoodKey, Mood } from './moods';

type MoodContextState = {
  moodKey: MoodKey;
  mood: Mood;
  setMoodKey: (m: MoodKey) => void;
};

const MoodContext = createContext<MoodContextState | null>(null);

export function MoodProvider({ children }: { children: React.ReactNode }) {
  const [moodKey, setMoodKey] = useLocalStorage<MoodKey>('mood', DEFAULT_MOOD);
  const mood = MOODS[moodKey] ?? MOODS[DEFAULT_MOOD];

  // 🔧 Itt globálisan (a :root-ra) beállítjuk a színeket
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--bg-from', mood.colors.bgFrom);
    root.style.setProperty('--bg-via', mood.colors.bgVia);
    root.style.setProperty('--bg-to', mood.colors.bgTo);
    root.style.setProperty('--accent', mood.colors.accent);
    root.style.setProperty('--accent-2', mood.colors.accent2);
  }, [mood]);

  return (
    <MoodContext.Provider value={{ moodKey, setMoodKey, mood }}>
      <div className="min-h-[100dvh] flex flex-col transition-colors duration-500">
        {children}
      </div>
    </MoodContext.Provider>
  );
}

export function useMood() {
  const ctx = useContext(MoodContext);
  if (!ctx) throw new Error('useMood must be used within MoodProvider');
  return ctx;
}
