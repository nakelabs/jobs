import { useState, type FormEvent, type KeyboardEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Plus, X } from 'lucide-react';
import { addEmployerRole } from '../../data/employerStore';
import {
  type DomainTrack,
  type RoleListing,
  type WorkType,
} from '../../data/mockRoles';
import { useAuth } from '../../context/AuthContext';

const DOMAIN_CONFIG: Record<
  DomainTrack,
  {
    slug: 'software' | 'finance' | 'operations' | 'growth';
    formatLabel: string;
    vettingFormat: RoleListing['vettingFormat'];
    practicalTestName: string;
  }
> = {
  'Software & Engineering': {
    slug: 'software',
    formatLabel: 'Laptop + Video + Live Coding',
    vettingFormat: 'LAPTOP + VIDEO + LIVE CODING',
    practicalTestName: '20m Live Coding & Debugging Sandbox',
  },
  'Finance & Accounting': {
    slug: 'finance',
    formatLabel: 'Audio-First + Practical Workspace',
    vettingFormat: 'AUDIO-FIRST + PRACTICAL WORKSPACE',
    practicalTestName: '20m Ledger & Reconciliation Audit',
  },
  'Operations & Supply Chain': {
    slug: 'operations',
    formatLabel: 'Audio-First + Practical Workspace',
    vettingFormat: 'AUDIO-FIRST + PRACTICAL WORKSPACE',
    practicalTestName: '20m Dispatch & Inventory Triage',
  },
  'Sales, Product & Growth': {
    slug: 'growth',
    formatLabel: 'Audio-First + Practical Workspace',
    vettingFormat: 'AUDIO-FIRST + PRACTICAL WORKSPACE',
    practicalTestName: '20m Pipeline & Funnel Audit',
  },
};

const STEPS = [
  { id: 1, label: '01 · Role Basics' },
  { id: 2, label: '02 · Compensation' },
  { id: 3, label: '03 · AI Rubric' },
] as const;

export function PostRolePage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [step, setStep] = useState<1 | 2 | 3>(1);

  const [title, setTitle] = useState('');
  const [domain, setDomain] = useState<DomainTrack>('Software & Engineering');
  const [workType, setWorkType] = useState<WorkType>('Remote');
  const [location, setLocation] = useState('Abuja / Remote');
  const [currency, setCurrency] = useState<'NGN' | 'USD'>('NGN');
  const [minBudget, setMinBudget] = useState('1000000');
  const [maxBudget, setMaxBudget] = useState('1500000');

  const [skills, setSkills] = useState<string[]>(['React', 'TypeScript']);
  const [skillInput, setSkillInput] = useState('');
  const [screeningFocus, setScreeningFocus] = useState('');

  const selectedConfig = DOMAIN_CONFIG[domain];

  const addSkill = () => {
    const trimmed = skillInput.trim();
    if (!trimmed || skills.includes(trimmed)) {
      setSkillInput('');
      return;
    }
    setSkills((prev) => [...prev, trimmed]);
    setSkillInput('');
  };

  const handleSkillKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addSkill();
    }
  };

  const handleNext = (e: FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep((prev) => (prev + 1) as 1 | 2 | 3);
    }
  };

  const handlePublish = (e: FormEvent) => {
    e.preventDefault();

    const symbol = currency === 'NGN' ? '₦' : '$';
    const compensation = `${symbol}${Number(minBudget).toLocaleString()} – ${symbol}${Number(maxBudget).toLocaleString()} / mo`;

    const newRole: RoleListing = {
      id: `role_${Date.now()}`,
      title: title.trim(),
      company: user?.companyName || 'Pillar Partner Labs',
      domain,
      domainSlug: selectedConfig.slug,
      location: location.trim(),
      workType,
      compensation,
      vettingFormat: selectedConfig.vettingFormat,
      practicalTestName: selectedConfig.practicalTestName,
      summary:
        screeningFocus.trim() ||
        `Vetted ${domain} opening calibrated with a 40-minute two-stage AI and practical assessment.`,
      responsibilities: [
        screeningFocus.trim() || 'Own core execution and domain deliverables.',
      ],
      requirements: skills.length > 0 ? skills : ['Verified 40m domain assessment'],
      rubricFocus: skills.slice(0, 3),
    };

    addEmployerRole(newRole);
    navigate('/employer/dashboard');
  };

  return (
    <div className="max-w-xl space-y-8">
      {/* Header */}
      <div className="space-y-4">
        <Link
          to="/employer/dashboard"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#525252] hover:text-black transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Overview</span>
        </Link>

        <h1 className="text-3xl font-medium tracking-[-0.015em] text-black">
          Post a Role
        </h1>

        {/* Clean 3-Stage Stepper */}
        <div className="grid grid-cols-3 border-b border-[#E5E5E5]">
          {STEPS.map((item) => {
            const isActive = step === item.id;
            const isDone = step > item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  if (item.id <= step) setStep(item.id);
                }}
                className={`pb-3 text-left font-mono text-xs transition-colors border-b-2 -mb-px ${
                  isActive
                    ? 'border-black text-black font-medium'
                    : isDone
                      ? 'border-transparent text-black cursor-pointer'
                      : 'border-transparent text-[#A3A3A3] cursor-default'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Stage 1 — Role Basics */}
      {step === 1 && (
        <form onSubmit={handleNext} className="border border-[#E5E5E5] rounded-xl p-6 md:p-8 bg-white/70 backdrop-blur-md shadow-[inset_0_1px_0_0_rgba(255,255,255,0.85),0_4px_20px_-8px_rgba(0,0,0,0.06)] space-y-6">
          <div className="space-y-1.5">
            <label htmlFor="roleTitle" className="block text-sm font-medium text-black">
              Job Title
            </label>
            <input
              id="roleTitle"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Senior Backend Engineer (FastAPI)"
              className="w-full rounded-lg border border-[#E5E5E5] bg-white px-3.5 py-2.5 text-sm text-black placeholder:text-[#A3A3A3] focus:border-black focus:outline-none"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="roleDomain" className="block text-sm font-medium text-black">
              Domain Track
            </label>
            <select
              id="roleDomain"
              value={domain}
              onChange={(e) => setDomain(e.target.value as DomainTrack)}
              className="w-full rounded-lg border border-[#E5E5E5] bg-white px-3.5 py-2.5 text-sm text-black focus:border-black focus:outline-none"
            >
              {(Object.keys(DOMAIN_CONFIG) as DomainTrack[]).map((track) => (
                <option key={track} value={track}>
                  {track}
                </option>
              ))}
            </select>
            <p className="font-mono text-[11px] text-[#525252]">
              Assessment: {selectedConfig.practicalTestName} ({selectedConfig.formatLabel})
            </p>
          </div>

          <div className="space-y-1.5">
            <span className="block text-sm font-medium text-black">Work Type</span>
            <div className="grid grid-cols-3 gap-2">
              {(['Remote', 'Hybrid', 'On-site'] as WorkType[]).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setWorkType(type)}
                  className={`rounded-lg border px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${
                    workType === type
                      ? 'border-black bg-black text-white'
                      : 'border-[#E5E5E5] bg-white text-[#525252] hover:border-black hover:text-black'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="roleLocation" className="block text-sm font-medium text-black">
              Location
            </label>
            <input
              id="roleLocation"
              type="text"
              required
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Lagos, Abuja, Remote..."
              className="w-full rounded-lg border border-[#E5E5E5] bg-white px-3.5 py-2.5 text-sm text-black focus:border-black focus:outline-none"
            />
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg bg-[#000000] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#262626] transition-colors cursor-pointer"
            >
              <span>Continue</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      )}

      {/* Stage 2 — Compensation */}
      {step === 2 && (
        <form onSubmit={handleNext} className="border border-[#E5E5E5] rounded-xl p-6 md:p-8 bg-white/70 backdrop-blur-md shadow-[inset_0_1px_0_0_rgba(255,255,255,0.85),0_4px_20px_-8px_rgba(0,0,0,0.06)] space-y-6">
          <div className="space-y-1.5">
            <span className="block text-sm font-medium text-black">Currency</span>
            <div className="grid grid-cols-2 gap-2">
              {(['NGN', 'USD'] as const).map((curr) => (
                <button
                  key={curr}
                  type="button"
                  onClick={() => setCurrency(curr)}
                  className={`rounded-lg border px-3 py-2.5 font-mono text-xs font-medium transition-colors cursor-pointer ${
                    currency === curr
                      ? 'border-black bg-black text-white'
                      : 'border-[#E5E5E5] bg-white text-[#525252] hover:border-black hover:text-black'
                  }`}
                >
                  {curr === 'NGN' ? '₦ Naira (NGN)' : '$ US Dollar (USD)'}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="minBudget" className="block text-sm font-medium text-black">
                Minimum Monthly ({currency === 'NGN' ? '₦' : '$'})
              </label>
              <input
                id="minBudget"
                type="number"
                required
                min={1}
                value={minBudget}
                onChange={(e) => setMinBudget(e.target.value)}
                className="w-full rounded-lg border border-[#E5E5E5] bg-white px-3.5 py-2.5 font-mono text-sm tabular-nums text-black focus:border-black focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="maxBudget" className="block text-sm font-medium text-black">
                Maximum Monthly ({currency === 'NGN' ? '₦' : '$'})
              </label>
              <input
                id="maxBudget"
                type="number"
                required
                min={1}
                value={maxBudget}
                onChange={(e) => setMaxBudget(e.target.value)}
                className="w-full rounded-lg border border-[#E5E5E5] bg-white px-3.5 py-2.5 font-mono text-sm tabular-nums text-black focus:border-black focus:outline-none"
              />
            </div>
          </div>

          <div className="pt-2 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="rounded-lg border border-[#E5E5E5] bg-white px-4 py-2.5 text-sm font-medium text-black hover:border-black transition-colors cursor-pointer"
            >
              Back
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg bg-[#000000] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#262626] transition-colors cursor-pointer"
            >
              <span>Continue</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      )}

      {/* Stage 3 — AI Interviewer Rubric */}
      {step === 3 && (
        <form onSubmit={handlePublish} className="border border-[#E5E5E5] rounded-xl p-6 md:p-8 bg-white/70 backdrop-blur-md shadow-[inset_0_1px_0_0_rgba(255,255,255,0.85),0_4px_20px_-8px_rgba(0,0,0,0.06)] space-y-6">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-black">
              Key Skills &amp; Tools
            </label>
            <div className="flex flex-wrap gap-1.5">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#E5E5E5] bg-[#F5F5F5] px-2.5 py-1 font-mono text-xs text-black"
                >
                  <span>{skill}</span>
                  <button
                    type="button"
                    onClick={() => setSkills((prev) => prev.filter((s) => s !== skill))}
                    className="text-[#525252] hover:text-black cursor-pointer"
                    aria-label={`Remove ${skill}`}
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={handleSkillKeyDown}
                placeholder="Add skill or tool (e.g. FastAPI, IFRS)..."
                className="flex-1 rounded-lg border border-[#E5E5E5] bg-white px-3 py-2 text-sm text-black placeholder:text-[#A3A3A3] focus:border-black focus:outline-none"
              />
              <button
                type="button"
                onClick={addSkill}
                className="inline-flex items-center gap-1 rounded-lg border border-[#E5E5E5] bg-white px-3.5 py-2 text-xs font-medium text-black hover:border-black transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add</span>
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="screeningFocus" className="block text-sm font-medium text-black">
              Custom Screening Focus
            </label>
            <textarea
              id="screeningFocus"
              rows={3}
              required
              value={screeningFocus}
              onChange={(e) => setScreeningFocus(e.target.value)}
              placeholder="What real-world problem should the AI probe candidates on?"
              className="w-full rounded-lg border border-[#E5E5E5] bg-white p-3.5 text-sm text-black placeholder:text-[#A3A3A3] focus:border-black focus:outline-none"
            />
          </div>

          <div className="pt-2 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="rounded-lg border border-[#E5E5E5] bg-white px-4 py-2.5 text-sm font-medium text-black hover:border-black transition-colors cursor-pointer"
            >
              Back
            </button>
            <button
              type="submit"
              className="rounded-lg bg-[#000000] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#F59E0B] hover:text-black transition-colors cursor-pointer"
            >
              Publish Role
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
