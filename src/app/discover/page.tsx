"use client";

import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { AlertCircle, ArrowRight, Compass, Loader2, RefreshCw, ShieldCheck } from "lucide-react";
import ProfileCard, { Profile } from "../../../components/ProfileCard";
import SwipeButtons from "../../../components/SwipeButtons";
import MatchModal from "../../../components/MatchModal";

export default function DiscoverPage() {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [swiping, setSwiping] = useState(false);
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState("");
  const [matchedProfile, setMatchedProfile] = useState<{ id: string; name: string; age: number; photo: string } | null>(null);

  useEffect(() => {
    const fetchProfiles = async () => {
      try {
        const response = await fetch("/api/feed", { cache: "no-store" });
        const data = await response.json();
        if (!response.ok || !data.success) throw new Error(data.message || "Failed to fetch profiles");
        setProfiles(data.profiles);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong");
      } finally {
        setLoading(false);
      }
    };
    fetchProfiles();
  }, []);

  const handleSwipe = async (action: "like" | "pass") => {
    const profile = profiles[currentIndex];
    if (!profile || swiping) return;
    setSwiping(true);
    setFeedback("");
    try {
      const response = await fetch("/api/swipe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profileId: profile._id, action }),
      });
      const data = await response.json();
      if (!response.ok || !data.success) throw new Error(data.message || "Swipe failed");
      setCurrentIndex((previous) => previous + 1);
      if (data.isMatch && data.match) setMatchedProfile(data.match);
      else setFeedback(action === "like" ? "Like sent" : "Passed for now");
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setSwiping(false);
    }
  };

  const currentProfile = profiles[currentIndex];

  return (
    <main className="app-shell">
      <div className="page-wrap max-w-5xl pt-8 sm:pt-12">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4 sm:mb-9">
          <div>
            <p className="eyebrow">Your next introduction</p>
            <h1 className="page-title">Discover</h1>
            <p className="page-subtitle">Take a look around. The best connections start naturally.</p>
          </div>
          <span className="mb-1 inline-flex items-center gap-2 rounded-full border border-[#eae7e1] bg-white px-3.5 py-2 text-xs font-medium text-[#77746f]"><ShieldCheck size={14} className="text-[#f05a46]" /> Thoughtful connections</span>
        </div>

        {loading ? (
          <div className="soft-card flex h-[min(68vh,600px)] min-h-[420px] flex-col items-center justify-center gap-4">
            <Loader2 className="animate-spin text-[#ff5c48]" size={28} />
            <p className="text-sm text-[#77746f]">Finding thoughtful introductions…</p>
          </div>
        ) : error ? (
          <div role="alert" className="soft-card flex min-h-64 flex-col items-center justify-center p-7 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#fff0ed] text-[#e94d3b]"><AlertCircle size={20} /></span>
            <h2 className="mt-4 text-lg font-semibold">We couldn’t load introductions</h2>
            <p className="mt-2 max-w-sm text-sm leading-6 text-[#77746f]">{error}</p>
            <button onClick={() => window.location.reload()} className="action-secondary mt-5"><RefreshCw size={15} /> Try again</button>
          </div>
        ) : currentProfile ? (
          <div className="mx-auto w-full max-w-[430px]">
            <AnimatePresence mode="wait">
              <ProfileCard key={currentProfile._id} profile={currentProfile} onSwipe={handleSwipe} disabled={swiping} />
            </AnimatePresence>
            <SwipeButtons onLike={() => handleSwipe("like")} onPass={() => handleSwipe("pass")} disabled={swiping} />
            {feedback && <p aria-live="polite" className="mt-5 text-center text-sm font-medium text-[#77746f]">{feedback}</p>}
            <div className="mt-5 flex items-center justify-center gap-2 text-xs text-[#88847d]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ff5c48]" /> {currentIndex + 1} of {profiles.length} introductions
            </div>
          </div>
        ) : (
          <div className="soft-card flex min-h-[min(62vh,500px)] flex-col items-center justify-center p-8 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#fff0ed] text-[#ed5946]"><Compass size={23} /></span>
            <h2 className="mt-5 text-xl font-semibold tracking-[-.03em]">You’re all caught up</h2>
            <p className="mt-2 max-w-sm text-sm leading-6 text-[#77746f]">You’ve seen everyone available right now. Check back soon for more introductions.</p>
            <a href="/matches" className="action-secondary mt-6">See your matches <ArrowRight size={15} /></a>
          </div>
        )}
      </div>
      <MatchModal isOpen={Boolean(matchedProfile)} profile={matchedProfile} onClose={() => setMatchedProfile(null)} />
    </main>
  );
}
