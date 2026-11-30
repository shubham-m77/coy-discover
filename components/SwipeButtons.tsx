"use client";

import { Heart, X } from "lucide-react";

interface SwipeButtonsProps {
  onLike: () => void;
  onPass: () => void;
  disabled?: boolean;
}

export default function SwipeButtons({ onLike, onPass, disabled = false }: SwipeButtonsProps) {
  return (
    <div className="mt-6 flex items-center justify-center gap-5">
      <button onClick={onPass} disabled={disabled} aria-label="Pass on this introduction" className="icon-button"><X size={25} strokeWidth={1.8} /></button>
      <button onClick={onLike} disabled={disabled} aria-label="Like this introduction" className="icon-button like h-[66px] w-[66px]"><Heart size={25} strokeWidth={1.8} /></button>
    </div>
  );
}
