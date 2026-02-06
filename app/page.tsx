import Link from 'next/link';
import { EVENT } from './lib/data';

export default function HomePage() {
  return (
    <main className="min-h-screen px-6 py-16">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-10">
        <section className="card">
          <span className="pill">Super Bowl LX · {EVENT.date}</span>
          <h1 className="mt-4 font-display text-5xl tracking-[0.08em] text-white">
            Watchparty Tippspiel
          </h1>
          <p className="mt-3 text-sm text-steel-400">{EVENT.teams}</p>
          <div className="mt-4 flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.3em] text-gold-300">
            <span>Over/Under Line</span>
            <span className="rounded-full border border-gold-400/30 bg-gold-500/10 px-3 py-1 text-gold-200">
              {EVENT.overUnder} Total Points
            </span>
          </div>

          <form className="mt-8 flex flex-col gap-3 sm:flex-row" action="/t">
            <input
              name="token"
              placeholder="Token eingeben"
              className="field flex-1"
              required
            />
            <button type="submit" className="btn-primary">
              Zum Tippschein
            </button>
          </form>
          <p className="mt-4 text-xs text-steel-500">
            Admin?{' '}
            <Link className="text-gold-300 hover:text-gold-200" href="/admin">
              Zum Admin-Panel
            </Link>
          </p>
        </section>

        <section className="grid gap-6 md:grid-cols-2">
          <div className="card">
            <h2 className="font-display text-2xl tracking-[0.08em] text-white">So funktioniert’s</h2>
            <ul className="mt-4 space-y-3 text-sm text-steel-300">
              <li>1. Jeder Teilnehmer bekommt einen persönlichen Token-Link.</li>
              <li>2. Name + 7 Kategorien ausfüllen (jeweils genau 1 Auswahl).</li>
              <li>3. Nach Abgabe ist der Tippschein gesperrt (read-only).</li>
              <li>4. In der Gesamtübersicht siehst du alle Tipps live.</li>
            </ul>
          </div>
          <div className="card">
            <h2 className="font-display text-2xl tracking-[0.08em] text-white">Quick Facts</h2>
            <div className="mt-4 grid gap-3 text-sm text-steel-300">
              <div className="flex items-center justify-between border-b border-white/5 pb-2">
                <span>Event</span>
                <span className="text-white">{EVENT.name}</span>
              </div>
              <div className="flex items-center justify-between border-b border-white/5 pb-2">
                <span>Teams</span>
                <span className="text-white">NE vs SEA</span>
              </div>
              <div className="flex items-center justify-between border-b border-white/5 pb-2">
                <span>Location</span>
                <span className="text-white">Watchparty</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Status</span>
                <span className="text-gold-300">Ready for Kickoff</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
