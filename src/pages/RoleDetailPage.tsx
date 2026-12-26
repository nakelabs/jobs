import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { MOCK_ROLES } from '../data/mockRoles';
import { useAuth } from '../context/AuthContext';

export function RoleDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { isAuthenticated, role: userRole } = useAuth();

  const role = MOCK_ROLES.find((item) => item.id === id);

  if (!role) {
    return (
      <section className="max-w-7xl mx-auto px-6 py-20 space-y-6">
        <Link
          to="/jobs"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#525252] hover:text-black transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Open Roles</span>
        </Link>
        <div className="border border-[#E5E5E5] rounded-xl p-10 bg-[#F5F5F5]/50 space-y-3">
          <h1 className="text-2xl font-medium tracking-normal text-black">
            Role not found
          </h1>
          <p className="text-sm text-[#525252]">
            This opening may have been filled or removed.
          </p>
        </div>
      </section>
    );
  }

  const isEngineering = role.domain === 'Software & Engineering';
  const applyTarget =
    isAuthenticated && userRole === 'talent'
      ? `/interview/${role.domainSlug}`
      : '/signup';

  return (
    <section className="max-w-7xl mx-auto px-6 py-10 md:py-16">
      <div className="mb-8">
        <Link
          to="/jobs"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#525252] hover:text-black transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Open Roles</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left 8 Columns: Role Details & 40-Min Vetting Breakdown */}
        <div className="lg:col-span-8 space-y-10">
          <header className="space-y-4 border-b border-[#E5E5E5] pb-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 rounded bg-[#F5F5F5] text-black">
                {role.domain}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 rounded border border-[#E5E5E5] text-[#525252]">
                {role.workType}
              </span>
            </div>

            <h1 className="text-3xl md:text-5xl font-medium tracking-[-0.015em] leading-[1.1] text-black">
              {role.title}
            </h1>

            <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-[#525252]">
              <span>
                {role.company} • {role.location}
              </span>
              <span className="font-mono font-medium text-black tabular-nums">
                {role.compensation}
              </span>
            </div>
          </header>

          {/* Overview */}
          <div className="space-y-3">
            <h2 className="text-lg font-medium tracking-normal text-black">
              Overview
            </h2>
            <p className="text-base text-[#525252] leading-relaxed">
              {role.summary}
            </p>
          </div>

          {/* Key Responsibilities */}
          <div className="space-y-3">
            <h2 className="text-lg font-medium tracking-normal text-black">
              Key Responsibilities
            </h2>
            <ul className="space-y-2.5 text-sm md:text-base text-[#525252] leading-relaxed">
              {role.responsibilities.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-black shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Requirements */}
          <div className="space-y-3">
            <h2 className="text-lg font-medium tracking-normal text-black">
              Requirements
            </h2>
            <ul className="space-y-2.5 text-sm md:text-base text-[#525252] leading-relaxed">
              {role.requirements.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#525252] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* What the 40-Min Vetting Covers */}
          <div className="border border-[#E5E5E5] rounded-xl p-6 md:p-8 bg-white/70 backdrop-blur-md shadow-[inset_0_1px_0_0_rgba(255,255,255,0.85),0_4px_20px_-8px_rgba(0,0,0,0.06)] space-y-6">
            <div className="space-y-1">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#F59E0B]">
                One-Shot Assessment
              </span>
              <h2 className="text-xl font-medium tracking-normal text-black">
                What the 40-Min Vetting Covers
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="border border-[#E5E5E5] rounded-lg p-5 bg-[#F5F5F5]/60 space-y-2">
                <div className="font-mono text-xs font-medium text-black">
                  Stage 01 (20m)
                </div>
                <p className="text-sm text-[#525252] leading-relaxed">
                  Character, work ethic, and domain scenarios calibrated to your CV.
                </p>
              </div>

              <div className="border border-[#E5E5E5] rounded-lg p-5 bg-[#F5F5F5]/60 space-y-2">
                <div className="font-mono text-xs font-medium text-black">
                  Stage 02 (20m)
                </div>
                <p className="text-sm font-medium text-black leading-relaxed">
                  {role.practicalTestName}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#E5E5E5]">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#525252] mr-1">
                Rubric Focus:
              </span>
              {role.rubricFocus.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-xs px-2.5 py-1 rounded bg-[#F5F5F5] text-black"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right 4 Columns: Sticky Action Card */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24">
          <div className="border border-[#E5E5E5] rounded-xl p-6 bg-[#F5F5F5]/75 backdrop-blur-md shadow-[inset_0_1px_0_0_rgba(255,255,255,0.85),0_4px_20px_-8px_rgba(0,0,0,0.06)] space-y-6">
            <div className="space-y-4">
              <div className="space-y-1">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#525252]">
                  Compensation
                </div>
                <div className="text-lg font-medium text-black font-mono tabular-nums">
                  {role.compensation}
                </div>
              </div>

              <div className="border-t border-[#E5E5E5] pt-4 space-y-1">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#525252]">
                  Domain Track
                </div>
                <div className="text-sm font-medium text-black">
                  {role.domain}
                </div>
              </div>

              <div className="border-t border-[#E5E5E5] pt-4 space-y-1.5">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#525252]">
                  Format Requirement
                </div>
                {isEngineering ? (
                  <span className="inline-block font-mono text-xs font-medium px-2.5 py-1 rounded bg-[#F59E0B] text-black">
                    Laptop + Video Required
                  </span>
                ) : (
                  <span className="inline-block font-mono text-xs font-medium px-2.5 py-1 rounded border border-[#E5E5E5] bg-white text-black">
                    Mobile-Friendly Audio
                  </span>
                )}
              </div>
            </div>

            <Link
              to={applyTarget}
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#000000] px-5 py-3 text-sm font-medium text-white hover:bg-[#F59E0B] hover:text-black transition-colors"
            >
              <span>Apply &amp; Start Vetting</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <div className="border-t border-[#E5E5E5] pt-4 flex items-start gap-2.5">
              <span
                className="mt-1.5 h-2 w-2 rounded-full bg-[#55DB9C] shrink-0"
                aria-hidden="true"
              />
              <p className="text-xs text-[#525252] leading-relaxed">
                Paid via Pillar, builds your Kobo credit score.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
