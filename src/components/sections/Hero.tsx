import { ArrowRight, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const HERO_SUMMARY_ROWS = [
  {
    title: 'Post a Role',
    description: 'Define the domain. AI handles first-round screening.',
    href: '/employers/post-a-role',
  },
  {
    title: 'Interview Once',
    description: 'One 40-minute AI and practical session matches you across roles.',
    href: '/talent/interview-once',
  },
  {
    title: 'Review Shortlists',
    description: 'Inspect ranked scorecards and recordings, not 500 CVs.',
    href: '/employers/review-shortlists',
  },
  {
    title: 'Verified Income',
    description: 'Payouts through Pillar build your Kobo credit profile.',
    href: '/talent/verified-income',
  },
];

export function Hero() {
  return (
    <section id="get-started" className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pt-16 pb-20 md:pt-24 md:pb-28 items-end">
        <div className="lg:col-span-7 space-y-8 pb-2">
          <h1 className="text-4xl md:text-6xl font-normal tracking-[-0.015em] leading-[1.1] text-[#171717]">
            <span className="font-semibold text-black">Jobs by Pillar</span> vets African experts with AI interviews.
          </h1>

          <div className="flex flex-wrap items-center gap-8 pt-1">
            <Link
              to="/jobs"
              className="group inline-flex items-center gap-2 text-base font-medium text-black hover:text-[#24B36B] transition-colors"
            >
              <span className="border-b border-black group-hover:border-[#24B36B] pb-0.5 transition-colors">
                Find a Role
              </span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/employers/post-a-role"
              className="group inline-flex items-center gap-2 text-base font-medium text-[#525252] hover:text-black transition-colors"
            >
              <span className="border-b border-transparent group-hover:border-black pb-0.5 transition-colors">
                Hire Vetted Talent
              </span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          {HERO_SUMMARY_ROWS.map((row) => (
            <Link
              key={row.title}
              to={row.href}
              className="group block border-b border-[#E5E5E5] last:border-b-0 py-5 first:pt-0"
            >
              <div className="inline-flex items-center gap-1.5">
                <h2 className="text-xl font-normal tracking-normal text-black group-hover:text-[#24B36B] transition-colors">
                  {row.title}
                </h2>
                <ChevronRight
                  className="w-4 h-4 text-[#A3A3A3] group-hover:text-[#24B36B] group-hover:translate-x-0.5 transition-all"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-1 text-sm leading-relaxed text-[#525252]">
                {row.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
