import Link from "next/link";
import { ArrowRight, Heart, LockKeyhole, Sparkles } from "lucide-react";

const steps = [
  { number: "01", title: "Discover at your pace", text: "Explore people and the little details that make each connection feel personal." },
  { number: "02", title: "Make the first move", text: "Like someone who caught your eye. Your choice stays yours." },
  { number: "03", title: "Find out if it’s mutual", text: "When you both feel the same way, Coy brings you together." },
];

export default function HomePage() {
  return (
    <main className="app-shell">
      <div className="page-wrap pt-8 sm:pt-12">
        <header className="flex items-center justify-between">
          <Link href="/" className="text-[25px] font-bold tracking-[-.07em]">coy<span className="text-[#ff5c48]">.</span></Link>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#eae7e1] bg-white px-3.5 py-2 text-xs font-medium text-[#77746f]"><LockKeyhole size={13} className="text-[#ff5c48]" /> Your connections stay yours</span>
        </header>

        <section className="relative mt-10 overflow-hidden rounded-[28px] border border-[#f0ddd8] bg-[#fff1ed] px-6 py-10 sm:mt-14 sm:px-12 sm:py-14">
          <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border border-[#f4d7d1] sm:right-[-25px] sm:top-[-105px] sm:h-[440px] sm:w-[440px]" />
          <div className="pointer-events-none absolute -right-3 -top-12 h-48 w-48 rounded-full border border-[#f4d7d1] sm:right-[55px] sm:top-[-24px] sm:h-[280px] sm:w-[280px]" />
          <div className="relative max-w-[620px]">
            <div className="eyebrow">A little less guessing</div>
            <h1 className="mt-5 max-w-[560px] text-[clamp(42px,8vw,76px)] font-semibold leading-[.99] tracking-[-.065em] text-[#252321]">Good connections start with a <span className="text-[#f05a46]">feeling.</span></h1>
            <p className="mt-6 max-w-md text-[16px] leading-7 text-[#726b65]">Meet people who feel like your kind of people. Take your time, make a connection, and see where it goes.</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/discover" className="action-primary">Start discovering <ArrowRight size={16} /></Link>
              <Link href="/matches" className="action-secondary">View your matches <Heart size={15} /></Link>
            </div>
            <p className="mt-5 text-xs text-[#8b817a]">A more thoughtful way to meet. Always at your pace.</p>
          </div>
        </section>

        <section className="mt-12 grid gap-8 pb-8 sm:mt-16 sm:grid-cols-[.8fr_1.2fr] sm:gap-14">
          <div className="sm:pt-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#fff0ed] text-[#ed5946]"><Sparkles size={18} /></span>
            <h2 className="mt-4 max-w-xs text-2xl font-semibold tracking-[-.04em]">Make room for something real.</h2>
            <p className="mt-3 max-w-sm text-sm leading-6 text-[#77746f]">No rush, no pressure. Just thoughtful introductions and the possibility of a mutual spark.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {steps.map((step) => (
              <article key={step.number} className="soft-card p-5 sm:p-4 lg:p-5">
                <span className="text-xs font-semibold tracking-[.12em] text-[#f05a46]">{step.number}</span>
                <h3 className="mt-5 text-[15px] font-semibold leading-5 tracking-[-.02em]">{step.title}</h3>
                <p className="mt-2 text-xs leading-5 text-[#77746f]">{step.text}</p>
              </article>
            ))}
          </div>
        </section>
        <footer className="border-t border-[#eae7e1] py-5 text-center text-xs text-[#9a958c]">Coy · Meaningful connections, made with care.</footer>
      </div>
    </main>
  );
}
