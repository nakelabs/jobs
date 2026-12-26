import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { TiltCard } from '../ui/TiltCard';

export function KoboCallout() {
  return (
    <section id="kobo-callout" className="max-w-7xl mx-auto px-6 pb-24 md:pb-28">
      <TiltCard
        maxTilt={2.5}
        className="bg-[#F5F5F5]/75 border border-[#E5E5E5] hover:border-black/40 rounded-2xl p-8 md:p-12"
      >
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-3 max-w-xl">
            <span className="inline-block bg-[#55DB9C] text-black text-xs font-bold px-3 py-1 rounded-full font-mono tracking-wide">
              CONNECTED TO KOBO
            </span>
            <h2 className="text-2xl md:text-3xl font-medium tracking-[-0.015em] text-black">
              Turn verified work into financial trust.
            </h2>
            <p className="text-sm md:text-base text-[#525252] leading-relaxed">
              Verified employment and payroll through Jobs by Pillar feed directly into Kobo credit scoring.
            </p>
          </div>

          <Link
            to="/talent/verified-income"
            className="group inline-flex items-center gap-2 text-sm font-medium text-black hover:text-[#24B36B] transition-colors whitespace-nowrap shrink-0"
          >
            <span className="border-b border-black group-hover:border-[#24B36B] pb-0.5 transition-colors">
              Explore Kobo
            </span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </TiltCard>
    </section>
  );
}
