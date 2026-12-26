import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { MOCK_ROLES } from '../data/mockRoles';
import { TiltCard } from '../components/ui/TiltCard';

function domainToSlug(domain?: string): string {
  switch (domain) {
    case 'Finance & Accounting':
      return 'finance';
    case 'Operations & Supply Chain':
      return 'operations';
    case 'Sales, Product & Growth':
      return 'sales';
    default:
      return 'software';
  }
}

export function TalentDashboardPage() {
  const { user } = useAuth();

  const profile = user?.talentProfile;
  const detectedDomain =
    profile?.domainTrack || user?.domainTrack || 'Software & Engineering';
  const domainSlug = domainToSlug(detectedDomain);
  const vettingStatus = profile?.vettingStatus ?? 'Not Started';
  const vettingScore = profile?.vettingScore ?? 88;

  const domainMatches = MOCK_ROLES.filter((r) => r.domain === detectedDomain);
  const recommendedRoles = (
    domainMatches.length >= 3
      ? domainMatches
      : [...domainMatches, ...MOCK_ROLES.filter((r) => r.domain !== detectedDomain)]
  ).slice(0, 3);

  const koboActive = vettingStatus === 'Verified';

  return (
    <div className="space-y-12">
      {/* Sharp Editorial Header */}
      <div className="border-b border-[#E5E5E5] pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <span className="font-mono text-[11px] uppercase tracking-wider text-[#525252]">
            {detectedDomain}
          </span>
          <h1 className="text-3xl md:text-4xl font-medium tracking-[-0.015em] text-black">
            Welcome, {user?.fullName || 'Expert'}
          </h1>
        </div>

        <Link
          to={vettingStatus === 'Verified' ? '/jobs' : `/interview/${domainSlug}`}
          className="inline-flex items-center gap-2 rounded-lg bg-[#000000] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#262626] transition-colors self-start sm:self-auto"
        >
          <span>
            {vettingStatus === 'Verified' ? 'Explore Roles' : 'Start 40m Vetting'}
          </span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* 3 Interactive 3D Vector Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <TiltCard className="border border-[#E5E5E5] hover:border-black rounded-xl p-6 bg-white">
          <div className="flex flex-col justify-between h-full space-y-6">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#525252]">
              Domain Vetting
            </span>
            <div className="text-3xl font-medium tracking-[-0.015em] text-black font-mono tabular-nums">
              {vettingStatus === 'Verified' ? `${vettingScore}/100` : 'Not Started'}
            </div>
            <Link
              to={vettingStatus === 'Verified' ? '/profile' : `/interview/${domainSlug}`}
              className="inline-flex items-center gap-1 text-xs font-medium text-black hover:text-[#525252] transition-colors"
            >
              <span>{vettingStatus === 'Verified' ? 'View Scorecard' : 'Begin Session'}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </TiltCard>

        <TiltCard className="border border-[#E5E5E5] hover:border-black rounded-xl p-6 bg-white">
          <div className="flex flex-col justify-between h-full space-y-6">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#525252]">
              Matched Roles
            </span>
            <div className="text-3xl font-medium tracking-[-0.015em] text-black font-mono tabular-nums">
              {domainMatches.length}
            </div>
            <Link
              to="/jobs"
              className="inline-flex items-center gap-1 text-xs font-medium text-black hover:text-[#525252] transition-colors"
            >
              <span>Browse All</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </TiltCard>

        <TiltCard className="border border-[#E5E5E5] hover:border-black rounded-xl p-6 bg-white">
          <div className="flex flex-col justify-between h-full space-y-6">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#525252]">
              <span className="h-2 w-2 rounded-full bg-[#55DB9C]" aria-hidden="true" />
              <span>Kobo Sync</span>
            </div>
            <div className="text-3xl font-medium tracking-[-0.015em] text-black">
              {koboActive ? 'Active' : 'Inactive'}
            </div>
            <Link
              to="/dashboard/income"
              className="inline-flex items-center gap-1 text-xs font-medium text-black hover:text-[#525252] transition-colors"
            >
              <span>Income Status</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </TiltCard>
      </div>

      {/* Clean Recommended Roles List */}
      <div className="space-y-4">
        <div className="flex items-baseline justify-between border-b border-[#E5E5E5] pb-3">
          <h2 className="text-lg font-medium tracking-normal text-black">
            Recommended Roles
          </h2>
          <Link
            to="/profile"
            className="font-mono text-xs text-[#525252] hover:text-black transition-colors"
          >
            Edit CV Profile →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-3">
          {recommendedRoles.map((role) => (
            <TiltCard
              key={role.id}
              maxTilt={3}
              className="border border-[#E5E5E5] hover:border-black rounded-xl bg-white"
            >
              <Link
                to={`/jobs/${role.id}`}
                className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <h3 className="text-base font-medium tracking-[-0.01em] text-black">
                    {role.title}
                  </h3>
                  <p className="text-xs text-[#525252]">
                    {role.company} • {role.location}
                  </p>
                </div>

                <div className="flex items-center gap-5 shrink-0">
                  <span className="font-mono text-xs font-medium text-black tabular-nums">
                    {role.compensation}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#525252]" />
                </div>
              </Link>
            </TiltCard>
          ))}
        </div>
      </div>
    </div>
  );
}
