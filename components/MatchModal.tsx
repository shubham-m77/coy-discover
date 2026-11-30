"use client";

import Image from "next/image";
import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, X } from "lucide-react";

interface MatchModalProps {
  isOpen: boolean;
  profile: { id: string; name: string; age: number; photo: string } | null;
  onClose: () => void;
}

export default function MatchModal({ isOpen, profile, onClose }: MatchModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && profile && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] flex items-center justify-center bg-[#201e1c]/55 p-4 backdrop-blur-sm" onClick={onClose}>
          <motion.div role="dialog" aria-modal="true" aria-labelledby="match-title" initial={{ scale: .96, opacity: 0, y: 18 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: .98, opacity: 0, y: 10 }} transition={{ type: "spring", stiffness: 260, damping: 24 }} onClick={(event) => event.stopPropagation()} className="relative w-full max-w-sm overflow-hidden rounded-[26px] border border-white/70 bg-[#faf9f6] p-7 text-center shadow-2xl sm:p-9">
            <button onClick={onClose} aria-label="Close match popup" className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-[#77746f] transition hover:bg-[#eeece7]"><X size={18} /></button>
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#fff0ed] text-[#ed5946]"><Heart size={21} fill="currentColor" /></span>
            <p className="eyebrow mt-5">A mutual feeling</p>
            <h2 id="match-title" className="mt-2 text-3xl font-semibold tracking-[-.05em]">It’s a match.</h2>
            <p className="mt-2 text-sm leading-6 text-[#77746f]">You and {profile.name} both felt a spark.</p>
            <div className="relative mx-auto mt-6 h-36 w-36 overflow-hidden rounded-full border-4 border-white shadow-[0_8px_24px_rgba(32,32,31,.12)]">
              <Image src={profile.photo} alt={profile.name} fill unoptimized className="object-cover" sizes="144px" />
            </div>
            <h3 className="mt-4 text-xl font-semibold tracking-[-.03em]">{profile.name}<span className="ml-1.5 font-normal text-[#77746f]">{profile.age}</span></h3>
            <p className="mt-1 text-xs text-[#77746f]">A new connection begins here.</p>
            <button onClick={onClose} className="action-primary mt-6 w-full">Keep discovering</button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
