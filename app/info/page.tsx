export default function InfoPage() {
  return (
    <section className="grid gap-4">
      <div className="card-bright">
        <h1 className="text-2xl font-bold">Információk</h1>
        <p className="mt-2 text-gray-700">
          A projekt Next.js (App Router) + TypeScript + Tailwind CSS alapokon készült. A verziókövetéshez GitHub, a fejlesztéshez VS Code használható.
          Az adatok (hangulat, teendők) a <strong>LocalStorage</strong>-ben tárolódnak – nincs szükség külön adatbázisra.
        </p>
      </div>

      <div className="card-bright">
        <h2 className="text-lg font-semibold">Felépítés</h2>
        <ul className="list-disc pl-6 text-gray-700 mt-2 space-y-1">
          <li><strong>Főoldal</strong> – rövid ismertető és hangulatválasztó.</li>
          <li><strong>Teendők</strong> – saját feladatok hozzáadása, hangulathoz illő ajánlásokkal.</li>
          <li><strong>Információk</strong> – a projekt összefoglalója, technológiák.</li>
        </ul>
      </div>

      <div className="card-bright">
        <h2 className="text-lg font-semibold">Fejlesztési ötletek</h2>
        <ul className="list-disc pl-6 text-gray-700 mt-2 space-y-1">
          <li>Motivációs idézetek API-ból (pl. idézet a napi hangulathoz).</li>
          <li>Világos / sötét téma váltó.</li>
          <li>Bejelentkezés és felhő alapú mentés adatbázisba.</li>
        </ul>
      </div>
    </section>
  )
}
