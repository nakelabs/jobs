import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, Pause, Play } from 'lucide-react';
import {
  getCandidatesForRole,
  getEmployerRoles,
  updateCandidateStatus,
} from '../../data/employerStore';
import { type CandidateStatus, type VettedCandidate } from '../../data/mockCandidates';

type FilterMode = 'All' | 'Shortlisted' | 'Score 80+';
type EvidenceTab = 'practical' | 'transcript' | 'cv';

export function RoleShortlistPage() {
  const { id } = useParams<{ id: string }>();
  const roles = getEmployerRoles();
  const role = roles.find((r) => r.id === id) ?? roles[0];

  const [candidates, setCandidates] = useState<VettedCandidate[]>(() =>
    getCandidatesForRole(role)
  );
  const [filterMode, setFilterMode] = useState<FilterMode>('All');
  const [selectedId, setSelectedId] = useState<string>(
    () => getCandidatesForRole(role)[0]?.id ?? ''
  );
  const [activeTab, setActiveTab] = useState<EvidenceTab>('practical');
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeTimestamp, setActiveTimestamp] = useState<string | null>(null);
  const [inviteSentFor, setInviteSentFor] = useState<Record<string, boolean>>({});

  const filteredCandidates = useMemo(() => {
    return candidates.filter((c) => {
      if (filterMode === 'Shortlisted') return c.status === 'Shortlisted';
      if (filterMode === 'Score 80+') return c.overallScore >= 80;
      return true;
    });
  }, [candidates, filterMode]);

  const selectedCandidate =
    filteredCandidates.find((c) => c.id === selectedId) ??
    filteredCandidates[0] ??
    candidates[0];

  const handleStatusChange = (candidateId: string, nextStatus: CandidateStatus) => {
    updateCandidateStatus(candidateId, nextStatus);
    setCandidates((prev) =>
      prev.map((c) => (c.id === candidateId ? { ...c, status: nextStatus } : c))
    );
  };

  return (
    <div className="space-y-8">
      {/* Page Header & Filters */}
      <div className="border-b border-black/10 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <Link
            to="/employer/dashboard"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#525252] hover:text-black transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Overview</span>
          </Link>
          <h1 className="text-2xl md:text-3xl font-medium tracking-[-0.015em] text-black">
            {role.title}
          </h1>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(['All', 'Shortlisted', 'Score 80+'] as FilterMode[]).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setFilterMode(mode)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                filterMode === mode
                  ? 'bg-[#000000] text-white'
                  : 'border border-black/10 bg-white/60 text-[#525252] hover:border-black hover:text-black'
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      {/* Master-Detail Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column (4 cols — Ranked Candidate List) */}
        <div className="lg:col-span-4 space-y-2.5">
          {filteredCandidates.length === 0 ? (
            <div className="border border-black/10 bg-white/60 backdrop-blur-md rounded-xl p-6 text-center text-xs text-[#525252]">
              No candidates match this filter.
            </div>
          ) : (
            filteredCandidates.map((cand) => {
              const isSelected = selectedCandidate?.id === cand.id;
              return (
                <button
                  key={cand.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(cand.id);
                    setIsPlaying(false);
                    setActiveTimestamp(null);
                  }}
                  className={`w-full text-left border rounded-xl px-4 py-3.5 backdrop-blur-md transition-all cursor-pointer flex items-center justify-between gap-3 ${
                    isSelected
                      ? 'border-black bg-white/85 shadow-[0_4px_16px_-6px_rgba(0,0,0,0.08)]'
                      : 'border-black/10 bg-white/55 hover:border-black/35'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className={`h-2 w-2 rounded-full shrink-0 ${
                          cand.authenticity.status === 'High'
                            ? 'bg-[#24B36B]'
                            : 'bg-[#F59E0B]'
                        }`}
                        title={`Authenticity: ${cand.authenticity.status}`}
                      />
                      <span className="text-sm font-medium text-black truncate">
                        {cand.name}
                      </span>
                    </div>
                    <div className="text-xs text-[#525252] truncate pl-4 mt-0.5">
                      {cand.location} • {cand.status}
                    </div>
                  </div>

                  <span className="font-mono text-sm font-medium text-black tabular-nums shrink-0">
                    {cand.overallScore}
                  </span>
                </button>
              );
            })
          )}
        </div>

        {/* Right Column (8 cols — Clean Focused Review Card) */}
        {selectedCandidate && (
          <div className="lg:col-span-8 border border-black/10 rounded-2xl p-6 md:p-8 bg-white/65 backdrop-blur-xl shadow-[inset_0_1px_0_0_rgba(255,255,255,0.9),0_8px_28px_-10px_rgba(0,0,0,0.07)] space-y-7">
            {/* Clean 2-Row Header */}
            <div className="space-y-5">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <h2 className="text-2xl font-medium tracking-normal text-black">
                    {selectedCandidate.name}
                  </h2>
                  <p className="text-sm text-[#525252]">
                    {selectedCandidate.headline}
                  </p>
                </div>

                {/* Overall Score + Authenticity */}
                <div className="text-right shrink-0">
                  <div className="font-mono text-2xl font-medium text-black tabular-nums leading-none">
                    {selectedCandidate.overallScore}
                    <span className="text-sm text-[#525252]">/100</span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-xs text-[#525252] mt-1.5">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        selectedCandidate.authenticity.status === 'High'
                          ? 'bg-[#24B36B]'
                          : 'bg-[#F59E0B]'
                      }`}
                    />
                    <span>{selectedCandidate.authenticity.status}</span>
                  </div>
                </div>
              </div>

              {/* Clean Single-Line Metadata */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#525252]">
                <span>{selectedCandidate.location}</span>
                <span>•</span>
                <span className="font-medium text-black tabular-nums">
                  {selectedCandidate.expectedRate}
                </span>
                <span>•</span>
                <span>{selectedCandidate.availability}</span>
              </div>

              {/* Clean Action Row */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() =>
                    handleStatusChange(selectedCandidate.id, 'Shortlisted')
                  }
                  className={`rounded-lg px-4 py-2 text-xs font-medium transition-colors cursor-pointer ${
                    selectedCandidate.status === 'Shortlisted'
                      ? 'bg-[#55DB9C] text-black'
                      : 'bg-[#000000] text-white hover:bg-[#24B36B]'
                  }`}
                >
                  {selectedCandidate.status === 'Shortlisted'
                    ? 'Shortlisted'
                    : 'Shortlist'}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setInviteSentFor((prev) => ({
                      ...prev,
                      [selectedCandidate.id]: true,
                    }))
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg border border-black/15 bg-white/80 px-3.5 py-2 text-xs font-medium text-black hover:border-black transition-colors cursor-pointer"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>
                    {inviteSentFor[selectedCandidate.id]
                      ? 'Invite Sent'
                      : 'Invite to Final Call'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleStatusChange(selectedCandidate.id, 'Rejected')
                  }
                  className="rounded-lg border border-black/10 bg-transparent px-3.5 py-2 text-xs font-medium text-[#525252] hover:border-black hover:text-black transition-colors cursor-pointer"
                >
                  Reject
                </button>
              </div>
            </div>

            {/* Clean Underline Tabs */}
            <div className="space-y-6">
              <div className="flex gap-6 border-b border-black/10">
                {(
                  [
                    { id: 'practical', label: 'Practical & Rubric' },
                    { id: 'transcript', label: 'Transcript & Audio' },
                    { id: 'cv', label: 'CV & Experience' },
                  ] as Array<{ id: EvidenceTab; label: string }>
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`pb-3 text-sm font-medium border-b-2 -mb-px transition-colors cursor-pointer ${
                      activeTab === tab.id
                        ? 'border-black text-black'
                        : 'border-transparent text-[#525252] hover:text-black'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {activeTab === 'practical' && (
                <div className="space-y-5">
                  {/* Single Clean Score Strip */}
                  <div className="grid grid-cols-3 gap-4 py-3 px-4 rounded-xl bg-black/[0.03] border border-black/5">
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-wider text-[#525252]">
                        Work Ethic
                      </div>
                      <div className="text-lg font-medium text-black tabular-nums mt-0.5">
                        {selectedCandidate.scores.workEthic}
                      </div>
                    </div>
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-wider text-[#525252]">
                        Scenarios
                      </div>
                      <div className="text-lg font-medium text-black tabular-nums mt-0.5">
                        {selectedCandidate.scores.domainScenarios}
                      </div>
                    </div>
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-wider text-[#525252]">
                        Practical
                      </div>
                      <div className="text-lg font-medium text-black tabular-nums mt-0.5">
                        {selectedCandidate.scores.practicalExecution}
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-[#525252] leading-relaxed">
                    {selectedCandidate.practicalSummary}
                  </p>

                  <pre className="rounded-xl bg-[#0A0A0A] text-white p-5 font-mono text-xs leading-relaxed overflow-x-auto">
                    {selectedCandidate.practicalOutputPreview}
                  </pre>
                </div>
              )}

              {activeTab === 'transcript' && (
                <div className="space-y-5">
                  <div className="border border-black/10 rounded-xl px-4 py-3.5 bg-black/[0.03] space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setIsPlaying((p) => !p)}
                        className="inline-flex items-center gap-2 font-mono text-xs font-medium text-black cursor-pointer"
                      >
                        {isPlaying ? (
                          <Pause className="w-3.5 h-3.5" />
                        ) : (
                          <Play className="w-3.5 h-3.5" />
                        )}
                        <span>
                          {isPlaying
                            ? `Playing • ${activeTimestamp ?? '02:14'}`
                            : 'Play Interview Clip • 18:42'}
                        </span>
                      </button>
                      <span className="font-mono text-[11px] text-[#525252] tabular-nums">
                        Tab switches: {selectedCandidate.authenticity.tabSwitches} • Latency:{' '}
                        {selectedCandidate.authenticity.avgLatencySec}s
                      </span>
                    </div>
                    <p className="text-xs text-[#525252]">
                      {selectedCandidate.authenticity.note}
                    </p>
                  </div>

                  <div className="space-y-4 max-h-64 overflow-y-auto pr-1">
                    {selectedCandidate.transcriptExcerpt.map((item, idx) => (
                      <div
                        key={idx}
                        className="border-b border-black/10 last:border-b-0 pb-3.5 space-y-1"
                      >
                        <div className="flex items-center gap-2 font-mono text-[11px]">
                          <button
                            type="button"
                            onClick={() => {
                              setActiveTimestamp(item.timestamp);
                              setIsPlaying(true);
                            }}
                            className="text-[#24B36B] hover:underline cursor-pointer tabular-nums"
                          >
                            {item.timestamp}
                          </button>
                          <span className="text-[#525252] uppercase">
                            {item.speaker}
                          </span>
                        </div>
                        <p className="text-sm text-black leading-relaxed">
                          {item.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'cv' && (
                <div className="space-y-6">
                  <div className="flex flex-wrap gap-1.5">
                    {selectedCandidate.skills.map((skill) => (
                      <span
                        key={skill}
                        className="font-mono text-xs px-2.5 py-1 rounded-md border border-black/10 bg-white/70 text-black"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="divide-y divide-black/10">
                    {selectedCandidate.workHistory.map((item) => (
                      <div key={item.role} className="py-3.5 first:pt-0 last:pb-0 space-y-1">
                        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                          <div className="text-sm font-medium text-black">
                            {item.role}{' '}
                            <span className="font-normal text-[#525252]">
                              • {item.company}
                            </span>
                          </div>
                          <span className="font-mono text-xs text-[#525252]">
                            {item.period}
                          </span>
                        </div>
                        <p className="text-xs text-[#525252] leading-relaxed">
                          {item.summary}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
