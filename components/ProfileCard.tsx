"use client";

import Image from "next/image";
import { MapPin } from "lucide-react";
import { motion, PanInfo, useMotionValue, useTransform } from "framer-motion";

export interface Profile {
  _id: string;
  name: string;
  age: number;
  photo: string;
  bio: string;
  location: string;
  interests: string[];
}

interface ProfileCardProps {
  profile: Profile;
  onSwipe: (action: "like" | "pass") => void;
  disabled?: boolean;
}

export default function ProfileCard({ profile, onSwipe, disabled = false }: ProfileCardProps) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-12, 12]);
  const likeOpacity = useTransform(x, [0, 100], [0, 1]);
  const passOpacity = useTransform(x, [-100, 0], [1, 0]);
  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (disabled) return;
    if (info.offset.x > 120) onSwipe("like");
    else if (info.offset.x < -120) onSwipe("pass");
  };

  return (
    <motion.div
      drag={!disabled ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.65}
      onDragEnd={handleDragEnd}
      style={{ x, rotate }}
      initial={{ opacity: 0, y: 18, scale: .98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ x: 420, opacity: 0, rotate: 16 }}
      transition={{ duration: .26 }}
      className="relative mx-auto h-[min(66svh,640px)] min-h-[430px] w-full cursor-grab overflow-hidden rounded-[26px] bg-[#e8e4df] shadow-[0_20px_55px_rgba(32,32,31,.14)] active:cursor-grabbing sm:min-h-[510px]"
    >
      <Image src={profile.photo} alt={profile.name} fill priority unoptimized draggable={false} className="pointer-events-none object-cover" sizes="(max-width: 640px) 100vw, 430px" />
      <motion.div style={{ opacity: likeOpacity }} className="absolute left-5 top-7 rotate-[-12deg] rounded-lg border-2 border-[#9df3be] px-3 py-1.5 text-xl font-bold tracking-[.1em] text-[#9df3be]">LIKE</motion.div>
      <motion.div style={{ opacity: passOpacity }} className="absolute right-5 top-7 rotate-[12deg] rounded-lg border-2 border-[#ff9385] px-3 py-1.5 text-xl font-bold tracking-[.1em] text-[#ff9385]">PASS</motion.div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/5 to-black/10" />
      <div className="pointer-events-none absolute bottom-0 w-full p-5 text-white sm:p-7">
        <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/20 px-2.5 py-1 text-[10px] font-medium text-white/90 backdrop-blur-sm"><span className="h-1.5 w-1.5 rounded-full bg-[#ff8d7c]" /> A new introduction</div>
        <h2 className="text-[32px] font-semibold leading-tight tracking-[-.045em] sm:text-4xl">{profile.name}<span className="ml-2 font-normal text-white/85">{profile.age}</span></h2>
        <div className="mt-2 flex items-center gap-1.5 text-sm text-white/85"><MapPin size={15} /> {profile.location}</div>
        <p className="mt-4 max-w-[34rem] text-sm leading-6 text-white/95">{profile.bio}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {profile.interests.map((interest) => <span key={interest} className="rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-[11px] font-medium text-white backdrop-blur-md">{interest}</span>)}
        </div>
      </div>
    </motion.div>
  );
}
