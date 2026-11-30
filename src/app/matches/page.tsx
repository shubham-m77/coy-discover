"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Heart, Loader2, RefreshCw, Sparkles } from "lucide-react";
import MatchCard from "../../../components/MatchCard";

interface Match {
  matchId: string;
  matchedAt: string;
  profile: { id: string; name: string; age: number; photo: string; bio: string; location: string; interests: string[] };
}

export default function MatchesPage() {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMatches = async () => {
      try {
        const response = await fetch("/api/matches", { cache: "no-store" });
        const data = await response.json();
        if (!response.ok || !data.success) throw new Error(data.message || "Failed to fetch matches");
        setMatches(data.matches);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong");
      } finally {
        setLoading(false);
      }
    };
    fetchMatches();
  }, []);

  return (
    <main className="app-shell">
      <div className="page-wrap max-w-3xl pt-8 sm:pt-12">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">A lovely thing in common</p>
            <h1 className="page-title">Your matches</h1>
            <p className="page-subtitle">Mutual connections, all in one place.</p>
          </div>
          <span className="mb-1 flex h-11 w-11 items-center justify-center rounded-full bg-[#fff0ed] text-[#ed5946]"><Heart size={19} /></span>
        </div>

        {loading ? (
          <div className="soft-card flex h-64 flex-col items-center justify-center gap-4">
            <Loader2 className="animate-spin text-[#ff5c48]" size={27} />
            <p className="text-sm text-[#77746f]">Gathering your connections…</p>
          </div>
        ) : error ? (
          <div role="alert" className="soft-card flex min-h-64 flex-col items-center justify-center p-7 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#fff0ed] text-[#e94d3b]"><Heart size={20} /></span>
            <h2 className="mt-4 text-lg font-semibold">Your matches couldn’t load</h2>
            <p className="mt-2 max-w-sm text-sm leading-6 text-[#77746f]">{error}</p>
            <button onClick={() => window.location.reload()} className="action-secondary mt-5"><RefreshCw size={15} /> Try again</button>
          </div>
        ) : matches.length > 0 ? (
          <div>
            <div className="mb-4 flex items-center gap-2 text-sm text-[#77746f]"><Sparkles size={15} className="text-[#ed5946]" /> {matches.length} mutual connection{matches.length !== 1 ? "s" : ""}</div>
            <div className="grid gap-3 sm:grid-cols-2">
              {matches.map((match) => <MatchCard key={match.matchId} profile={match.profile} matchedAt={match.matchedAt} />)}
            </div>
          </div>
        ) : (
          <div className="soft-card flex min-h-[min(62vh,500px)] flex-col items-center justify-center p-8 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#fff0ed] text-[#ed5946]"><Heart size={23} /></span>
            <h2 className="mt-5 text-xl font-semibold tracking-[-.03em]">Your story starts with a hello</h2>
            <p className="mt-2 max-w-sm text-sm leading-6 text-[#77746f]">When you and someone else feel a mutual spark, you’ll find that connection right here.</p>
            <Link href="/discover" className="action-primary mt-6">Explore introductions <ArrowRight size={15} /></Link>
          </div>
        )}
      </div>
    </main>
  );
}
