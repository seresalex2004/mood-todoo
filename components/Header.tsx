'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useMood } from '@/lib/MoodContext';
import { MOODS, MOOD_ORDER } from '@/lib/moods';
import { FaSmile, FaLeaf, FaBolt, FaCloudSun, FaCoffee } from 'react-icons/fa';

const moodIcon: Record<string, JSX.Element> = {
  vidam: <FaSmile />,
  nyugodt: <FaLeaf />,
  fokuszalt: <FaBolt />,
  stresszes: <FaCloudSun />,
  "fáradt": <FaCoffee />,
};

export default function Header() {
  const { moodKey, setMoodKey, mood } = useMood();
  const pathname = usePathname();

  const NavLink = ({ href, label }: { href: string; label: string }) => {
    const active = pathname === href;
    return (
      <Link href={href} className={`px-3 py-2 rounded-xl text-sm font-medium transition border ${active ? 'text-white border-transparent shadow-soft' : 'hover:bg-white/70 border-white/60'}`} style={active ? { background: 'linear-gradient(90deg, var(--accent), var(--accent-2))' } : {}}>
        {label}
      </Link>
    );
  };

  return (
    <header className="sticky top-0 z-50">
      <div className="mx-auto max-w-5xl px-4 py-4 backdrop-blur-md bg-white/40 rounded-b-2xl shadow-soft">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl text-white grid place-items-center shadow-soft`} style={{ background: 'var(--accent)' }}>
              {moodIcon[moodKey]}
            </div>
            <div className="font-semibold text-lg">Hangulat alapú teendőlista</div>
          </Link>
          <nav className="flex items-center gap-2">
            <NavLink href="/" label="Főoldal" />
            <NavLink href="/todos" label="Teendők" />
            <NavLink href="/info" label="Információk" />
          </nav>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          {MOOD_ORDER.map((k) => (
            <button
              key={k}
              onClick={() => setMoodKey(k)}
              className={`chip border-white/60 bg-white/60 ${k===moodKey ? 'ring-2 ring-black/10' : ''}`}
              aria-pressed={k===moodKey}
            >
              <span className={`accent-dot`}></span>
              {MOODS[k].name}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
