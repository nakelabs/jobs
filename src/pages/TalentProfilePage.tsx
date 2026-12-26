import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, Pencil, Upload } from 'lucide-react';
import {
  useAuth,
  type TalentProfile,
  type WorkHistoryItem,
} from '../context/AuthContext';
import { TiltCard } from '../components/ui/TiltCard';

export function TalentProfilePage() {
  const { user, saveTalentProfile } = useAuth();
  const [editingExp, setEditingExp] = useState(false);

  const profile: TalentProfile = user?.talentProfile ?? {
    fullName: user?.fullName || 'Chinedu Eze',
    headline: 'Expert • Ready for Vetting',
    domainTrack: user?.domainTrack || 'Software & Engineering',
    location: 'Lagos, Nigeria',
    currency: 'NGN',
    monthlyRate: '1200000',
    skills: ['TypeScript', 'React', 'PostgreSQL'],
    workHistory: [
      {
        id: 'wh_fallback_1',
        role: 'Senior Engineer',
        company: 'Pillar Partner Studio',
        period: '2022 – Present',
        summary: 'Built production systems and internal tooling.',
      },
    ],
    vettingStatus: 'Not Started',
  };

  const [draftHistory, setDraftHistory] = useState<WorkHistoryItem[]>(
    profile.workHistory
  );

  const formattedRate =
    profile.currency === 'USD'
      ? `$${Number(profile.monthlyRate || 0).toLocaleString()} / mo`
      : `₦${Number(profile.monthlyRate || 0).toLocaleString()} / mo`;

  const handleWorkChange = (id: string, patch: Partial<WorkHistoryItem>) => {
    setDraftHistory((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...patch } : item))
    );
  };

  const handleToggleEdit = () => {
    if (editingExp) {
      saveTalentProfile({ ...profile, workHistory: draftHistory });
      setEditingExp(false);
    } else {
      setDraftHistory(profile.workHistory);
      setEditingExp(true);
    }
  };

  return (
    <div className="space-y-12">
      {/* Sharp Editorial Header */}
      <header className="border-b border-[#E5E5E5] pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <div className="font-mono text-[11px] uppercase tracking-wider text-[#525252]">
            {profile.domainTrack} • {profile.location} •{' '}
            <span className="text-black tabular-nums">{formattedRate}</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-medium tracking-[-0.015em] text-black">
            {profile.fullName}
          </h1>
          <p className="text-base text-[#525252]">{profile.headline}</p>
        </div>

        <Link
          to="/onboarding"
          className="inline-flex items-center gap-2 rounded-lg border border-[#E5E5E5] bg-white px-4 py-2.5 text-sm font-medium text-black hover:border-black transition-colors whitespace-nowrap self-start md:self-auto"
        >
          <Upload className="w-4 h-4" />
          <span>Re-upload CV</span>
        </Link>
      </header>

      {/* 2 Interactive 3D Vector Status Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <TiltCard className="border border-[#E5E5E5] hover:border-black rounded-xl p-6 bg-white">
          <div className="flex flex-col justify-between h-full space-y-5">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#525252]">
              40m Domain Vetting
            </span>
            <div className="text-2xl font-medium tracking-normal text-black font-mono tabular-nums">
              {profile.vettingStatus === 'Verified'
                ? `Verified (${profile.vettingScore ?? 88}/100)`
                : profile.vettingStatus}
            </div>
            <Link
              to={profile.vettingStatus === 'Verified' ? '/jobs' : '/interview/software'}
              className="inline-flex items-center gap-1 text-xs font-medium text-black hover:text-[#525252] transition-colors"
            >
              <span>
                {profile.vettingStatus === 'Verified' ? 'Explore Roles' : 'Start 40m Vetting'}
              </span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </TiltCard>

        <TiltCard className="border border-[#E5E5E5] hover:border-black rounded-xl p-6 bg-white">
          <div className="flex flex-col justify-between h-full space-y-5">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#525252]">
              <span className="h-2 w-2 rounded-full bg-[#55DB9C]" aria-hidden="true" />
              <span>Kobo Credit Tie-In</span>
            </div>
            <div className="text-2xl font-medium tracking-normal text-black">
              Verified Income Sync
            </div>
            <Link
              to="/dashboard/income"
              className="inline-flex items-center gap-1 text-xs font-medium text-black hover:text-[#525252] transition-colors"
            >
              <span>View Income Status</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </TiltCard>
      </div>

      {/* Skills & Stack */}
      <section className="space-y-4">
        <h2 className="text-lg font-medium tracking-normal text-black border-b border-[#E5E5E5] pb-3">
          Skills &amp; Stack
        </h2>
        <div className="flex flex-wrap gap-2">
          {profile.skills.map((skill) => (
            <span
              key={skill}
              className="font-mono text-xs px-3 py-1.5 rounded-md border border-[#E5E5E5] bg-white text-black"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Experience & Projects */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4 border-b border-[#E5E5E5] pb-3">
          <h2 className="text-lg font-medium tracking-normal text-black">
            Experience &amp; Projects
          </h2>
          <button
            type="button"
            onClick={handleToggleEdit}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E5E5] bg-white px-3 py-1.5 text-xs font-medium text-black hover:border-black transition-colors cursor-pointer"
          >
            {editingExp ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Save</span>
              </>
            ) : (
              <>
                <Pencil className="w-3.5 h-3.5" />
                <span>Edit</span>
              </>
            )}
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3">
          {(editingExp ? draftHistory : profile.workHistory).map((item) =>
            editingExp ? (
              <div
                key={item.id}
                className="border border-[#E5E5E5] rounded-xl p-5 bg-white space-y-2.5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={item.role}
                    onChange={(e) =>
                      handleWorkChange(item.id, { role: e.target.value })
                    }
                    aria-label="Role title"
                    className="rounded-lg border border-[#E5E5E5] px-3 py-1.5 text-sm font-medium text-black focus:border-black focus:outline-none"
                  />
                  <input
                    type="text"
                    value={item.company}
                    onChange={(e) =>
                      handleWorkChange(item.id, { company: e.target.value })
                    }
                    aria-label="Company"
                    className="rounded-lg border border-[#E5E5E5] px-3 py-1.5 text-sm text-[#525252] focus:border-black focus:outline-none"
                  />
                </div>
                <input
                  type="text"
                  value={item.period}
                  onChange={(e) =>
                    handleWorkChange(item.id, { period: e.target.value })
                  }
                  aria-label="Period"
                  className="w-full sm:w-48 rounded-lg border border-[#E5E5E5] px-3 py-1.5 font-mono text-xs text-[#525252] focus:border-black focus:outline-none"
                />
                <textarea
                  rows={2}
                  value={item.summary}
                  onChange={(e) =>
                    handleWorkChange(item.id, { summary: e.target.value })
                  }
                  aria-label="Summary"
                  className="w-full rounded-lg border border-[#E5E5E5] px-3 py-1.5 text-sm text-[#525252] focus:border-black focus:outline-none"
                />
              </div>
            ) : (
              <TiltCard
                key={item.id}
                maxTilt={3}
                className="border border-[#E5E5E5] hover:border-black rounded-xl p-5 bg-white"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <h3 className="text-base font-medium tracking-[-0.01em] text-black">
                      {item.role}{' '}
                      <span className="font-normal text-[#525252]">
                        • {item.company}
                      </span>
                    </h3>
                    <span className="font-mono text-xs text-[#525252] shrink-0">
                      {item.period}
                    </span>
                  </div>
                  <p className="text-sm text-[#525252] leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              </TiltCard>
            )
          )}
        </div>
      </section>
    </div>
  );
}
