"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, House, Compass } from "lucide-react";

const navItems = [
  { label: "Home", href: "/", icon: House },
  { label: "Discover", href: "/discover", icon: Compass },
  { label: "Matches", href: "/matches", icon: Heart },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Main navigation" className="nav-bar">
      <div className="flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link key={item.href} href={item.href} aria-current={isActive ? "page" : undefined} data-active={isActive} className="nav-link">
              <Icon size={18} strokeWidth={isActive ? 2.3 : 1.8} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
