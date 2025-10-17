'use client'
import Link from 'next/link'
import { useMood } from '@/lib/MoodContext'
import { MOODS, MOOD_ORDER } from '@/lib/moods'

export default function HomePage() {
  return (
    <section className="grid gap-4">
      <Intro />
      <MoodCards />
      <CTA />
    </section>
  )
}

function Intro() {
  return (
    <div className="card-bright">
      <h1 className="text-2xl font-extrabold title-accent">„Hangulat alapú teendőlista”</h1>
      <p className="mt-2 text-gray-700">
        Webes alkalmazás, ahol kiválaszthatod az aktuális hangulatod, és az oldal ehhez igazítja a megjelenést és az ajánlott teendőket.
        A cél: megmutatni, hogyan lehet dinamikus, személyre szabott felületet építeni Next.js segítségével.
      </p>
    </div>
  )
}

function MoodCards() {
  const { moodKey, mood, setMoodKey } = useMood();
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {MOOD_ORDER.map(k => {
        const m = MOODS[k];
        const active = k===moodKey;
        return (
          <button key={k} onClick={()=>setMoodKey(k)} className={`card text-left transition ${active ? 'ring-2 ring-black/10' : 'hover:translate-y-[-2px]'}`}>
            <div className="flex items-center justify-between">
              <div className="text-lg font-semibold">{m.name}</div>
              <span className={`w-3 h-3 rounded-full ${m.accent}`} />
            </div>
            <p className="mt-2 text-gray-700">{m.description}</p>
            <ul className="mt-3 list-disc pl-6 text-gray-700">
              {m.suggestions.map((s,i)=>(<li key={i}>{s}</li>))}
            </ul>
          </button>
        )
      })}
    </div>
  )
}

function CTA() {
  return (
    <div className="card flex flex-col sm:flex-row items-center justify-between gap-4">
      <div>
        <div className="font-semibold">Készen állsz?</div>
        <p className="text-gray-700">Ugorj a teendőkhöz és kezdd el felvenni a saját listád!</p>
      </div>
      <Link href="/todos" className="btn-accent">Ugrás a teendőkhöz</Link>
    </div>
  )
}
