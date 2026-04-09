'use client';

import { useState } from 'react';
import ShortenForm from './components/ShortenForm';
import LinksTable from './components/LinksTable';

export default function Home() {
  const [refreshSignal, setRefreshSignal] = useState(0);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Header */}
      <header className="border-b border-zinc-800 bg-zinc-950/80 backdrop-blur sticky top-0 z-10">
        <div className="mx-auto max-w-4xl px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-emerald-400 font-mono font-bold text-lg">✂ snip</span>
            <span className="text-zinc-600 text-xs font-mono">url shortener</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-zinc-500 font-mono">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              postgres
            </span>
            <span className="text-zinc-700">·</span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              redis
            </span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-12 flex flex-col gap-10">
        {/* Hero */}
        <section className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold tracking-tight">
            Shorten any URL
          </h1>
          <p className="text-zinc-400 text-sm">
            Paste a long URL and get a short link. Click counts are tracked in Redis,
            links persist in PostgreSQL — all running in Docker.
          </p>
        </section>

        {/* Form */}
        <section>
          <ShortenForm onSuccess={() => setRefreshSignal((n) => n + 1)} />
        </section>

        {/* Links */}
        <section className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-zinc-300 uppercase tracking-widest">
              Recent links
            </h2>
            <span className="text-xs text-zinc-500 font-mono">auto-refreshes every 5s</span>
          </div>
          <LinksTable refreshSignal={refreshSignal} />
        </section>

        {/* Stack badge */}
        <section className="border-t border-zinc-800 pt-8">
          <p className="text-xs text-zinc-600 mb-3 uppercase tracking-widest font-semibold">Stack</p>
          <div className="flex flex-wrap gap-2">
            {[
              { label: 'Next.js 16', color: 'border-zinc-600 text-zinc-400' },
              { label: 'TypeScript', color: 'border-blue-800 text-blue-400' },
              { label: 'PostgreSQL 16', color: 'border-sky-800 text-sky-400' },
              { label: 'Redis 7', color: 'border-red-800 text-red-400' },
              { label: 'Docker Compose', color: 'border-blue-700 text-blue-300' },
              { label: 'Tailwind CSS 4', color: 'border-cyan-800 text-cyan-400' },
            ].map(({ label, color }) => (
              <span
                key={label}
                className={`rounded-full border px-3 py-1 text-xs font-mono ${color}`}
              >
                {label}
              </span>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
