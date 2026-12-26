import { Link } from 'react-router-dom';
import { ArrowRight, Plus } from 'lucide-react';
import {
  getAllCandidates,
  getCandidatesForRole,
  getEmployerRoles,
} from '../../data/employerStore';
import { useAuth } from '../../context/AuthContext';
import { TiltCard } from '../../components/ui/TiltCard';

export function EmployerDashboardPage() {
  const { user } = useAuth();
  const roles = getEmployerRoles();
  const allCandidates = getAllCandidates();

  const shortlistReadyCount = allCandidates.filter(
    (c) => c.status !== 'Rejected'
  ).length;
  const avgScore =
    allCandidates.length > 0
      ? Math.round(
          allCandidates.reduce((sum, c) => sum + c.overallScore, 0) /
            allCandidates.length
        )
      : 0;

  return (
    <div className="space-y-12">
      {/* Sharp Editorial Header */}
      <div className="border-b border-[#E5E5E5] pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <span className="font-mono text-[11px] uppercase tracking-wider text-[#525252]">
            {user?.companyName || 'Employer Workspace'}
          </span>
          <h1 className="text-3xl md:text-4xl font-medium tracking-[-0.015em] text-black">
            Employer Overview
          </h1>
        </div>

        <Link
          to="/employer/post"
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#000000] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#262626] transition-colors whitespace-nowrap self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Post a Role</span>
        </Link>
      </div>

      {/* 3 Interactive 3D Vector Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <TiltCard className="border border-[#E5E5E5] hover:border-black rounded-xl p-6 bg-white">
          <div className="space-y-4">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#525252]">
              Active Roles
            </span>
            <div className="text-4xl font-medium tracking-[-0.015em] text-black font-mono tabular-nums">
              {roles.length}
            </div>
          </div>
        </TiltCard>

        <TiltCard className="border border-[#E5E5E5] hover:border-black rounded-xl p-6 bg-white">
          <div className="space-y-4">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#525252]">
              Shortlist Ready
            </span>
            <div className="text-4xl font-medium tracking-[-0.015em] text-black font-mono tabular-nums">
              {shortlistReadyCount}
            </div>
          </div>
        </TiltCard>

        <TiltCard className="border border-[#E5E5E5] hover:border-black rounded-xl p-6 bg-white">
          <div className="space-y-4">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#525252]">
              Avg. Score
            </span>
            <div className="text-4xl font-medium tracking-[-0.015em] text-black font-mono tabular-nums">
              {avgScore}/100
            </div>
          </div>
        </TiltCard>
      </div>

      {/* Clean Active Roles List */}
      <div className="space-y-4">
        <div className="flex items-baseline justify-between border-b border-[#E5E5E5] pb-3">
          <h2 className="text-lg font-medium tracking-normal text-black">
            Active Roles
          </h2>
          <span className="font-mono text-xs text-[#525252] tabular-nums">
            {roles.length} openings
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3">
          {roles.map((role) => {
            const vettedCount = getCandidatesForRole(role).length;
            return (
              <TiltCard
                key={role.id}
                maxTilt={3}
                className="border border-[#E5E5E5] hover:border-black rounded-xl bg-white"
              >
                <Link
                  to={`/employer/roles/${role.id}`}
                  className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2.5">
                      <h3 className="text-base font-medium tracking-[-0.01em] text-black">
                        {role.title}
                      </h3>
                      <span className="h-1.5 w-1.5 rounded-full bg-[#55DB9C]" title="Live" />
                    </div>
                    <p className="text-xs text-[#525252]">
                      {role.domain} • {role.location}
                    </p>
                  </div>

                  <div className="flex items-center gap-5 shrink-0">
                    <span className="font-mono text-xs text-[#525252] tabular-nums">
                      {vettedCount} vetted
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#525252]" />
                  </div>
                </Link>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </div>
  );
}
