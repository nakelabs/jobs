import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import {
  DOMAIN_OPTIONS,
  MOCK_ROLES,
  WORK_TYPE_OPTIONS,
  type DomainTrack,
  type WorkType,
} from '../data/mockRoles';
import { TiltCard } from '../components/ui/TiltCard';

export function ExploreRolesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDomain, setSelectedDomain] = useState<'All' | DomainTrack>('All');
  const [selectedWorkType, setSelectedWorkType] = useState<'All' | WorkType>('All');

  const filteredRoles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MOCK_ROLES.filter((role) => {
      if (selectedDomain !== 'All' && role.domain !== selectedDomain) {
        return false;
      }
      if (selectedWorkType !== 'All' && role.workType !== selectedWorkType) {
        return false;
      }
      if (!q) return true;

      const haystack = [
        role.title,
        role.company,
        role.location,
        role.domain,
        role.summary,
        ...role.rubricFocus,
        ...role.requirements,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [searchQuery, selectedDomain, selectedWorkType]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedDomain('All');
    setSelectedWorkType('All');
  };

  return (
    <section className="max-w-6xl mx-auto px-6 py-10 md:py-14 space-y-10">
      {/* Sharp Editorial Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#E5E5E5] pb-8">
        <div className="space-y-1.5">
          <div className="font-mono text-[11px] uppercase tracking-wider text-[#525252] tabular-nums">
            {filteredRoles.length} Open {filteredRoles.length === 1 ? 'Role' : 'Roles'}
          </div>
          <h1 className="text-3xl md:text-5xl font-medium tracking-[-0.015em] text-black">
            Open Roles
          </h1>
        </div>

        <div className="relative w-full md:w-80">
          <Search
            className="w-4 h-4 text-[#525252] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by title, skill, or location..."
            aria-label="Search open roles"
            className="w-full rounded-lg border border-[#E5E5E5] bg-white pl-10 pr-4 py-2.5 text-sm text-black placeholder:text-[#A3A3A3] focus:border-black focus:outline-none"
          />
        </div>
      </div>

      {/* Streamlined Filter Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1.5">
          {DOMAIN_OPTIONS.map((domain) => (
            <button
              key={domain}
              type="button"
              onClick={() => setSelectedDomain(domain)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                selectedDomain === domain
                  ? 'bg-[#000000] text-white'
                  : 'border border-[#E5E5E5] bg-white text-[#525252] hover:border-black hover:text-black'
              }`}
            >
              {domain}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {WORK_TYPE_OPTIONS.map((workType) => (
            <button
              key={workType}
              type="button"
              onClick={() => setSelectedWorkType(workType)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                selectedWorkType === workType
                  ? 'bg-[#000000] text-white'
                  : 'border border-[#E5E5E5] bg-white text-[#525252] hover:border-black hover:text-black'
              }`}
            >
              {workType}
            </button>
          ))}
        </div>
      </div>

      {/* Role List */}
      {filteredRoles.length === 0 ? (
        <div className="border border-[#E5E5E5] rounded-xl p-12 text-center bg-white space-y-4">
          <p className="text-base font-medium text-black">
            No roles match these filters
          </p>
          <p className="text-sm text-[#525252]">
            Try clearing your search or selecting a different domain track.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center justify-center rounded-lg bg-[#000000] px-4 py-2 text-sm font-medium text-white hover:bg-[#262626] transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3">
          {filteredRoles.map((role) => {
            const isEngineering = role.domain === 'Software & Engineering';
            const vettingFormat = isEngineering
              ? '40m • Laptop + Video'
              : '40m • Audio-First';

            return (
              <TiltCard
                key={role.id}
                maxTilt={3}
                className="border border-[#E5E5E5] hover:border-black rounded-xl bg-white"
              >
                <Link
                  to={`/jobs/${role.id}`}
                  className="group p-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <h2 className="text-lg font-medium tracking-normal text-black">
                      {role.title}
                    </h2>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#525252]">
                      <span>{role.company}</span>
                      <span>•</span>
                      <span>{role.location}</span>
                      <span>•</span>
                      <span>{role.workType}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between md:justify-end gap-5 shrink-0">
                    <div className="md:text-right space-y-0.5">
                      <div className="font-mono text-sm font-medium text-black tabular-nums">
                        {role.compensation}
                      </div>
                      <div className="font-mono text-[11px] text-[#525252]">
                        {vettingFormat}
                      </div>
                    </div>
                    <ArrowRight
                      className="w-4 h-4 text-[#A3A3A3] group-hover:text-black group-hover:translate-x-0.5 transition-all"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              </TiltCard>
            );
          })}
        </div>
      )}
    </section>
  );
}
