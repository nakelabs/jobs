import {
  useState,
  type ChangeEvent,
  type DragEvent,
  type FormEvent,
  type KeyboardEvent,
} from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Upload, X } from 'lucide-react';
import { AuthLayout } from '../../components/layout';
import {
  useAuth,
  type TalentProfile,
  type WorkHistoryItem,
} from '../../context/AuthContext';

const DOMAIN_TRACKS = [
  'Software & Engineering',
  'Finance & Accounting',
  'Operations & Supply Chain',
  'Sales, Product & Growth',
];

function extractMockProfile(
  fileName: string,
  fallbackName: string,
  fallbackTrack: string,
  existing?: TalentProfile
): TalentProfile {
  if (existing) {
    return { ...existing, cvFileName: fileName };
  }

  const lower = fileName.toLowerCase();
  const detectedTrack = lower.includes('fin') || lower.includes('acct')
    ? 'Finance & Accounting'
    : lower.includes('ops') || lower.includes('supply')
      ? 'Operations & Supply Chain'
      : lower.includes('sales') || lower.includes('growth')
        ? 'Sales, Product & Growth'
        : fallbackTrack || 'Software & Engineering';

  const presets: Record<string, Omit<TalentProfile, 'fullName' | 'cvFileName' | 'vettingStatus'>> = {
    'Software & Engineering': {
      headline: 'Senior Software Engineer • React, TypeScript & Backend Systems',
      domainTrack: 'Software & Engineering',
      location: 'Abuja, Nigeria',
      currency: 'NGN',
      monthlyRate: '1400000',
      skills: ['TypeScript', 'React', 'Python', 'FastAPI', 'PostgreSQL'],
      workHistory: [
        {
          id: 'wh_1',
          role: 'Senior Frontend Engineer',
          company: 'Kora Labs Africa',
          period: '2023 – Present',
          summary: 'Led merchant settlement UI and multi-currency checkout flows.',
        },
        {
          id: 'wh_2',
          role: 'Software Engineer',
          company: 'NairaFlow Systems',
          period: '2020 – 2023',
          summary: 'Built APIs and automated reconciliation tooling for SMEs.',
        },
      ],
    },
    'Finance & Accounting': {
      headline: 'Chartered Financial Controller • IFRS, Treasury & Tax Compliance',
      domainTrack: 'Finance & Accounting',
      location: 'Lagos, Nigeria',
      currency: 'NGN',
      monthlyRate: '1250000',
      skills: ['IFRS Reporting', 'VAT & WHT', 'Bank Reconciliation', 'Excel', 'ERP'],
      workHistory: [
        {
          id: 'wh_1',
          role: 'Financial Controller',
          company: 'Zuri Commerce Group',
          period: '2022 – Present',
          summary: 'Owned month-end close, statutory filings, and multi-entity audits.',
        },
      ],
    },
    'Operations & Supply Chain': {
      headline: 'Operations & Logistics Lead • Fleet Dispatch & Inventory Control',
      domainTrack: 'Operations & Supply Chain',
      location: 'Abuja, Nigeria',
      currency: 'NGN',
      monthlyRate: '950000',
      skills: ['Fleet Dispatch', 'Inventory Triage', 'Vendor SLAs', 'Procurement'],
      workHistory: [
        {
          id: 'wh_1',
          role: 'Dispatch Operations Lead',
          company: 'KwikRoute Logistics',
          period: '2021 – Present',
          summary: 'Managed regional hub fulfillment and last-mile rider SLAs.',
        },
      ],
    },
    'Sales, Product & Growth': {
      headline: 'B2B Enterprise Sales Lead • Pipeline Strategy & Account Expansion',
      domainTrack: 'Sales, Product & Growth',
      location: 'Lagos / Remote',
      currency: 'USD',
      monthlyRate: '2600',
      skills: ['Enterprise B2B', 'Pipeline Audit', 'Negotiation', 'CRM Ops'],
      workHistory: [
        {
          id: 'wh_1',
          role: 'Enterprise Account Executive',
          company: 'Pillar Buy Enterprise',
          period: '2022 – Present',
          summary: 'Closed multi-year B2B procurement accounts across West Africa.',
        },
      ],
    },
  };

  const template = presets[detectedTrack] ?? presets['Software & Engineering'];

  return {
    fullName: fallbackName || 'Chinedu Eze',
    ...template,
    cvFileName: fileName,
    vettingStatus: 'Not Started',
  };
}

export function OnboardingPage() {
  const { user, role, completeOnboarding, saveTalentProfile } = useAuth();
  const navigate = useNavigate();

  // Talent 2-step state: 'upload' -> 'extracting' -> 'review'
  const [talentStep, setTalentStep] = useState<'upload' | 'extracting' | 'review'>('upload');
  const [isDragging, setIsDragging] = useState(false);
  const [cvFileName, setCvFileName] = useState('');
  const [profile, setProfile] = useState<TalentProfile>(() =>
    extractMockProfile(
      user?.talentProfile?.cvFileName || 'CV.pdf',
      user?.fullName || '',
      user?.domainTrack || 'Software & Engineering',
      user?.talentProfile
    )
  );
  const [newSkill, setNewSkill] = useState('');

  // Employer state
  const [companySize, setCompanySize] = useState('11-50');
  const [industry, setIndustry] = useState('Fintech & Financial Services');
  const [hiringLocation, setHiringLocation] = useState('Remote');
  const [website, setWebsite] = useState('');

  const activeRole = role ?? 'talent';

  const startExtraction = (file: File) => {
    setCvFileName(file.name);
    setTalentStep('extracting');

    const extracted = extractMockProfile(
      file.name,
      user?.fullName || '',
      user?.domainTrack || 'Software & Engineering',
      user?.talentProfile
    );
    setProfile(extracted);

    setTimeout(() => {
      setTalentStep('review');
    }, 1100);
  };

  const handleCvChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) startExtraction(file);
  };

  const handleDrop = (e: DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) startExtraction(file);
  };

  const handleAddSkill = () => {
    const trimmed = newSkill.trim();
    if (!trimmed || profile.skills.includes(trimmed)) {
      setNewSkill('');
      return;
    }
    setProfile((prev) => ({ ...prev, skills: [...prev.skills, trimmed] }));
    setNewSkill('');
  };

  const handleSkillKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddSkill();
    }
  };

  const handleRemoveSkill = (skill: string) => {
    setProfile((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s !== skill),
    }));
  };

  const updateWorkItem = (id: string, patch: Partial<WorkHistoryItem>) => {
    setProfile((prev) => ({
      ...prev,
      workHistory: prev.workHistory.map((item) =>
        item.id === id ? { ...item, ...patch } : item
      ),
    }));
  };

  const handleTalentConfirm = (e: FormEvent) => {
    e.preventDefault();
    saveTalentProfile(profile);
    navigate('/dashboard');
  };

  const handleEmployerSubmit = (e: FormEvent) => {
    e.preventDefault();
    completeOnboarding({
      companySize,
      industry,
      hiringLocation,
      website,
    });
    navigate('/employer/dashboard');
  };

  return (
    <AuthLayout role={activeRole}>
      {activeRole === 'employer' ? (
        <div className="space-y-8">
          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-wider text-[#24B36B]">
              Employer Onboarding
            </span>
            <h1 className="text-3xl font-medium tracking-[-0.015em] text-black">
              Set up {user?.companyName || 'your workspace'}
            </h1>
            <p className="text-sm text-[#525252]">
              Tell us about your team so we can calibrate your hiring rubrics.
            </p>
          </div>

          <form onSubmit={handleEmployerSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="companySize" className="block text-sm font-medium text-black">
                Company Size
              </label>
              <select
                id="companySize"
                value={companySize}
                onChange={(e) => setCompanySize(e.target.value)}
                className="w-full rounded-lg border border-[#E5E5E5] bg-white px-3.5 py-2.5 text-sm text-black focus:border-black focus:outline-none"
              >
                <option value="1-10">1–10 employees</option>
                <option value="11-50">11–50 employees</option>
                <option value="51-200">51–200 employees</option>
                <option value="200+">200+ employees</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="industry" className="block text-sm font-medium text-black">
                Industry
              </label>
              <input
                id="industry"
                type="text"
                required
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                placeholder="Fintech, Logistics, Commerce..."
                className="w-full rounded-lg border border-[#E5E5E5] bg-white px-3.5 py-2.5 text-sm text-black focus:border-black focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-black">
                Primary Hiring Location
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {['Remote', 'Abuja', 'Lagos', 'Pan-Africa'].map((loc) => (
                  <button
                    key={loc}
                    type="button"
                    onClick={() => setHiringLocation(loc)}
                    className={`rounded-lg border px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${
                      hiringLocation === loc
                        ? 'border-black bg-black text-white'
                        : 'border-[#E5E5E5] bg-white text-[#525252] hover:border-black hover:text-black'
                    }`}
                  >
                    {loc}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="website" className="block text-sm font-medium text-black">
                Website <span className="text-[#525252] font-normal">(Optional)</span>
              </label>
              <input
                id="website"
                type="url"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                placeholder="https://company.com"
                className="w-full rounded-lg border border-[#E5E5E5] bg-white px-3.5 py-2.5 text-sm text-black placeholder:text-[#A3A3A3] focus:border-black focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full mt-2 rounded-lg bg-[#000000] px-5 py-3 text-sm font-medium text-white hover:bg-[#24B36B] transition-colors cursor-pointer"
            >
              Go to Employer Dashboard
            </button>
          </form>
        </div>
      ) : talentStep !== 'review' ? (
        /* Step 1 — Upload CV + Extraction State */
        <div className="space-y-8">
          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-wider text-[#24B36B]">
              Step 01 of 02 • Upload CV
            </span>
            <h1 className="text-3xl font-medium tracking-[-0.015em] text-black">
              Upload your CV to build your profile
            </h1>
            <p className="text-sm text-[#525252]">
              We extract your skills, work history, and primary domain track automatically.
            </p>
          </div>

          {talentStep === 'extracting' ? (
            <div className="border border-[#E5E5E5] rounded-xl p-8 bg-[#F5F5F5]/60 space-y-3">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-black">
                <span className="h-2 w-2 rounded-full bg-[#24B36B] animate-pulse" />
                <span>EXTRACTING PROFILE DATA...</span>
              </div>
              <p className="font-mono text-xs text-[#525252]">
                Parsing skills, work history, and domain track from {cvFileName}
              </p>
            </div>
          ) : (
            <label
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              className={`flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed p-10 text-center cursor-pointer transition-colors ${
                isDragging
                  ? 'border-black bg-[#F5F5F5]'
                  : 'border-[#E5E5E5] bg-[#FFFFFF] hover:border-black'
              }`}
            >
              <Upload className="w-6 h-6 text-[#525252]" />
              <div className="space-y-1">
                <p className="text-sm font-medium text-black">
                  Drop your CV here or click to browse
                </p>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#525252]">
                  PDF, DOCX • Max 5MB
                </p>
              </div>
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleCvChange}
                className="sr-only"
              />
            </label>
          )}
        </div>
      ) : (
        /* Step 2 — Review & Confirm Extracted Profile */
        <div className="space-y-6">
          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-wider text-[#24B36B]">
              Step 02 of 02 • Review Extracted Profile
            </span>
            <h1 className="text-2xl md:text-3xl font-medium tracking-[-0.015em] text-black">
              Confirm your details
            </h1>
            <p className="text-xs font-mono text-[#525252]">
              Source: {profile.cvFileName} • Click any field to edit
            </p>
          </div>

          <form onSubmit={handleTalentConfirm} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label htmlFor="pFullName" className="block text-xs font-medium text-[#525252]">
                  Full Name
                </label>
                <input
                  id="pFullName"
                  type="text"
                  required
                  value={profile.fullName}
                  onChange={(e) => setProfile((p) => ({ ...p, fullName: e.target.value }))}
                  className="w-full rounded-lg border border-[#E5E5E5] bg-white px-3 py-2 text-sm text-black focus:border-black focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="pLocation" className="block text-xs font-medium text-[#525252]">
                  Location
                </label>
                <input
                  id="pLocation"
                  type="text"
                  required
                  value={profile.location}
                  onChange={(e) => setProfile((p) => ({ ...p, location: e.target.value }))}
                  className="w-full rounded-lg border border-[#E5E5E5] bg-white px-3 py-2 text-sm text-black focus:border-black focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label htmlFor="pHeadline" className="block text-xs font-medium text-[#525252]">
                Headline
              </label>
              <input
                id="pHeadline"
                type="text"
                required
                value={profile.headline}
                onChange={(e) => setProfile((p) => ({ ...p, headline: e.target.value }))}
                className="w-full rounded-lg border border-[#E5E5E5] bg-white px-3 py-2 text-sm text-black focus:border-black focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label htmlFor="pTrack" className="block text-xs font-medium text-[#525252]">
                  Detected Domain Track
                </label>
                <select
                  id="pTrack"
                  value={profile.domainTrack}
                  onChange={(e) => setProfile((p) => ({ ...p, domainTrack: e.target.value }))}
                  className="w-full rounded-lg border border-[#E5E5E5] bg-white px-3 py-2 text-sm text-black focus:border-black focus:outline-none"
                >
                  {DOMAIN_TRACKS.map((track) => (
                    <option key={track} value={track}>
                      {track}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label htmlFor="pRate" className="block text-xs font-medium text-[#525252]">
                  Expected Monthly Rate
                </label>
                <div className="flex gap-1.5">
                  <select
                    aria-label="Currency"
                    value={profile.currency}
                    onChange={(e) =>
                      setProfile((p) => ({ ...p, currency: e.target.value as 'NGN' | 'USD' }))
                    }
                    className="rounded-lg border border-[#E5E5E5] bg-[#F5F5F5] px-2.5 py-2 text-xs font-mono font-medium text-black focus:border-black focus:outline-none"
                  >
                    <option value="NGN">₦</option>
                    <option value="USD">$</option>
                  </select>
                  <input
                    id="pRate"
                    type="number"
                    required
                    min={1}
                    value={profile.monthlyRate}
                    onChange={(e) => setProfile((p) => ({ ...p, monthlyRate: e.target.value }))}
                    className="w-full rounded-lg border border-[#E5E5E5] bg-white px-3 py-2 text-sm font-mono tabular-nums text-black focus:border-black focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Skills (removable / addable pills) */}
            <div className="space-y-2">
              <span className="block text-xs font-medium text-[#525252]">Skills</span>
              <div className="flex flex-wrap gap-1.5">
                {profile.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#E5E5E5] bg-[#F5F5F5] px-2.5 py-1 font-mono text-xs text-black"
                  >
                    <span>{skill}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveSkill(skill)}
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
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  onKeyDown={handleSkillKeyDown}
                  placeholder="Add a skill..."
                  className="flex-1 rounded-lg border border-[#E5E5E5] bg-white px-3 py-1.5 text-xs text-black placeholder:text-[#A3A3A3] focus:border-black focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleAddSkill}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#E5E5E5] bg-white px-3 py-1.5 text-xs font-medium text-black hover:border-black transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add</span>
                </button>
              </div>
            </div>

            {/* Work History Cards (inline editable) */}
            <div className="space-y-2">
              <span className="block text-xs font-medium text-[#525252]">Work History</span>
              <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
                {profile.workHistory.map((item) => (
                  <div
                    key={item.id}
                    className="border border-[#E5E5E5] rounded-lg p-3 bg-[#F5F5F5]/40 space-y-2"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={item.role}
                        onChange={(e) => updateWorkItem(item.id, { role: e.target.value })}
                        aria-label="Role title"
                        className="rounded border border-[#E5E5E5] bg-white px-2.5 py-1 text-xs font-medium text-black focus:border-black focus:outline-none"
                      />
                      <input
                        type="text"
                        value={item.company}
                        onChange={(e) => updateWorkItem(item.id, { company: e.target.value })}
                        aria-label="Company"
                        className="rounded border border-[#E5E5E5] bg-white px-2.5 py-1 text-xs text-[#525252] focus:border-black focus:outline-none"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <input
                        type="text"
                        value={item.period}
                        onChange={(e) => updateWorkItem(item.id, { period: e.target.value })}
                        aria-label="Period"
                        className="rounded border border-[#E5E5E5] bg-white px-2.5 py-1 font-mono text-[11px] text-[#525252] focus:border-black focus:outline-none"
                      />
                      <input
                        type="text"
                        value={item.summary}
                        onChange={(e) => updateWorkItem(item.id, { summary: e.target.value })}
                        aria-label="Summary"
                        className="sm:col-span-2 rounded border border-[#E5E5E5] bg-white px-2.5 py-1 text-xs text-[#525252] focus:border-black focus:outline-none"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Action Bar */}
            <div className="pt-3 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => setTalentStep('upload')}
                className="sm:w-auto rounded-lg border border-[#000000] bg-white px-4 py-2.5 text-sm font-medium text-black hover:bg-[#F5F5F5] transition-colors cursor-pointer"
              >
                Re-upload CV
              </button>
              <button
                type="submit"
                className="flex-1 rounded-lg bg-[#000000] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#24B36B] transition-colors cursor-pointer"
              >
                Confirm Profile &amp; Continue →
              </button>
            </div>
          </form>
        </div>
      )}
    </AuthLayout>
  );
}
