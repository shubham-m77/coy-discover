"use client";

import Image from "next/image";
import { Heart, MapPin } from "lucide-react";

interface MatchProfile {
  id: string;
  name: string;
  age: number;
  photo: string;
  bio: string;
  location: string;
  interests: string[];
}

interface MatchCardProps {
  profile: MatchProfile;
  matchedAt: string;
}

export default function MatchCard({ profile, matchedAt }: MatchCardProps) {
  return (
    <article className="soft-card group overflow-hidden p-3.5 transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_34px_rgba(32,32,31,.08)]">
      <div className="flex items-center gap-3.5">
        <div className="relative h-[74px] w-[74px] shrink-0 overflow-hidden rounded-[16px] bg-[#f0ede8]">
          <Image src={profile.photo} alt={profile.name} fill unoptimized className="object-cover transition duration-300 group-hover:scale-105" sizes="74px" />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-[15px] font-semibold tracking-[-.02em]">{profile.name}<span className="ml-1.5 font-normal text-[#77746f]">{profile.age}</span></h3>
          <div className="mt-1 flex items-center gap-1 text-xs text-[#77746f]"><MapPin size={12} /> {profile.location}</div>
          <p className="mt-2 truncate text-xs text-[#77746f]">{profile.bio}</p>
          <p className="mt-2 text-[10px] font-medium text-[#e85a47]">Mutual since {new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric", year: "numeric" }).format(new Date(matchedAt))}</p>
        </div>
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#fff0ed] text-[#ed5946]" aria-label="Mutual match"><Heart size={15} fill="currentColor" /></span>
      </div>
    </article>
  );
}
