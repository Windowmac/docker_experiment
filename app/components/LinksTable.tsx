'use client';

import { useEffect, useState, useCallback } from 'react';

type Link = {
  slug: string;
  url: string;
  createdAt: string;
  clicks: number;
};

function timeAgo(dateStr: string): string {
  const seconds = Math.floor((Date.now() - new Date(dateStr).getTime()) / 1000);
  if (seconds < 60) return `${seconds}s ago`;
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  return `${Math.floor(seconds / 86400)}d ago`;
}

function truncate(str: string, max: number): string {
  return str.length > max ? str.slice(0, max) + '…' : str;
}

export default function LinksTable({ refreshSignal }: { refreshSignal: number }) {
  const [links, setLinks] = useState<Link[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchLinks = useCallback(async () => {
    try {
      const res = await fetch('/api/links');
      if (res.ok) setLinks(await res.json());
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchLinks();
  }, [fetchLinks, refreshSignal]);

  // Poll every 5 seconds so click counts update live
  useEffect(() => {
    const id = setInterval(fetchLinks, 5000);
    return () => clearInterval(id);
  }, [fetchLinks]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16 text-zinc-500 text-sm">
        Loading links…
      </div>
    );
  }

  if (links.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 gap-2 text-zinc-500">
        <span className="text-3xl">✂️</span>
        <p className="text-sm">No links yet. Paste a URL above to get started.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-zinc-800">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-zinc-800 text-zinc-400 text-xs uppercase tracking-widest">
            <th className="px-4 py-3 text-left font-medium">Short link</th>
            <th className="px-4 py-3 text-left font-medium">Original URL</th>
            <th className="px-4 py-3 text-right font-medium">Clicks</th>
            <th className="px-4 py-3 text-right font-medium">Created</th>
          </tr>
        </thead>
        <tbody>
          {links.map((link, i) => {
            const shortUrl = `${window.location.origin}/s/${link.slug}`;
            return (
              <tr
                key={link.slug}
                className={`border-b border-zinc-800 last:border-0 transition-colors hover:bg-zinc-900 ${
                  i === 0 ? 'animate-fade-in' : ''
                }`}
              >
                <td className="px-4 py-3">
                  <a
                    href={shortUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-emerald-400 hover:text-emerald-300 transition-colors"
                  >
                    /s/{link.slug}
                  </a>
                  <button
                    onClick={() => navigator.clipboard.writeText(shortUrl)}
                    className="ml-2 text-zinc-600 hover:text-zinc-300 transition-colors text-xs"
                    title="Copy to clipboard"
                  >
                    ⎘
                  </button>
                </td>
                <td className="px-4 py-3 text-zinc-300 font-mono text-xs max-w-xs">
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-zinc-100 transition-colors"
                    title={link.url}
                  >
                    {truncate(link.url, 55)}
                  </a>
                </td>
                <td className="px-4 py-3 text-right">
                  <span className="inline-flex items-center gap-1 text-zinc-200 tabular-nums">
                    <span className="text-zinc-500 text-xs">↗</span>
                    {link.clicks.toLocaleString()}
                  </span>
                </td>
                <td className="px-4 py-3 text-right text-zinc-500 text-xs">
                  {timeAgo(link.createdAt)}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
