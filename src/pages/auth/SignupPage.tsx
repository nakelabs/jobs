import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthLayout } from '../../components/layout';
import { useAuth, type UserRole } from '../../context/AuthContext';

const DOMAIN_TRACKS = [
  'Software & Engineering',
  'Finance & Accounting',
  'Operations & Supply Chain',
  'Sales, Product & Growth',
];

export function SignupPage() {
  const { signup } = useAuth();
  const navigate = useNavigate();

  const [role, setRole] = useState<UserRole>('talent');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [domainTrack, setDomainTrack] = useState(DOMAIN_TRACKS[0]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    signup({
      fullName,
      email,
      phone,
      password,
      role,
      companyName: role === 'employer' ? companyName : undefined,
      domainTrack: role === 'talent' ? domainTrack : undefined,
    });
    navigate('/onboarding');
  };

  return (
    <AuthLayout role={role}>
      <div className="space-y-8">
        <div className="space-y-2">
          <span className="font-mono text-xs uppercase tracking-wider text-[#525252]">
            Create Account
          </span>
          <h1 className="text-3xl font-medium tracking-[-0.015em] text-black">
            Get started with Jobs by Pillar
          </h1>
        </div>

        {/* Segmented Role Toggle */}
        <div
          className="grid grid-cols-2 p-1 rounded-lg border border-[#E5E5E5] bg-[#F5F5F5]"
          role="tablist"
          aria-label="Account role"
        >
          <button
            type="button"
            role="tab"
            aria-selected={role === 'talent'}
            onClick={() => setRole('talent')}
            className={`px-3 py-2.5 rounded-md text-xs sm:text-sm font-medium transition-colors ${
              role === 'talent'
                ? 'bg-[#000000] text-white'
                : 'text-[#525252] hover:text-black'
            }`}
          >
            I'm Looking for Work (Talent)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={role === 'employer'}
            onClick={() => setRole('employer')}
            className={`px-3 py-2.5 rounded-md text-xs sm:text-sm font-medium transition-colors ${
              role === 'employer'
                ? 'bg-[#000000] text-white'
                : 'text-[#525252] hover:text-black'
            }`}
          >
            I'm Hiring (Employer)
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="fullName" className="block text-sm font-medium text-black">
              Full Name
            </label>
            <input
              id="fullName"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Chinedu Eze"
              className="w-full rounded-lg border border-[#E5E5E5] bg-white px-3.5 py-2.5 text-sm text-black placeholder:text-[#A3A3A3] focus:border-black focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="email" className="block text-sm font-medium text-black">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="w-full rounded-lg border border-[#E5E5E5] bg-white px-3.5 py-2.5 text-sm text-black placeholder:text-[#A3A3A3] focus:border-black focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="phone" className="block text-sm font-medium text-black">
              Phone Number
            </label>
            <input
              id="phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+234 800 000 0000"
              className="w-full rounded-lg border border-[#E5E5E5] bg-white px-3.5 py-2.5 text-sm text-black placeholder:text-[#A3A3A3] focus:border-black focus:outline-none"
            />
          </div>

          {role === 'employer' ? (
            <div className="space-y-1.5">
              <label htmlFor="companyName" className="block text-sm font-medium text-black">
                Company Name
              </label>
              <input
                id="companyName"
                type="text"
                required
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="Acme Africa Ltd."
                className="w-full rounded-lg border border-[#E5E5E5] bg-white px-3.5 py-2.5 text-sm text-black placeholder:text-[#A3A3A3] focus:border-black focus:outline-none"
              />
            </div>
          ) : (
            <div className="space-y-1.5">
              <label htmlFor="domainTrack" className="block text-sm font-medium text-black">
                Primary Domain Track
              </label>
              <select
                id="domainTrack"
                value={domainTrack}
                onChange={(e) => setDomainTrack(e.target.value)}
                className="w-full rounded-lg border border-[#E5E5E5] bg-white px-3.5 py-2.5 text-sm text-black focus:border-black focus:outline-none"
              >
                {DOMAIN_TRACKS.map((track) => (
                  <option key={track} value={track}>
                    {track}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="space-y-1.5">
            <label htmlFor="password" className="block text-sm font-medium text-black">
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 8 characters"
              className="w-full rounded-lg border border-[#E5E5E5] bg-white px-3.5 py-2.5 text-sm text-black placeholder:text-[#A3A3A3] focus:border-black focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full mt-2 rounded-lg bg-[#000000] px-5 py-3 text-sm font-medium text-white hover:bg-[#24B36B] transition-colors cursor-pointer"
          >
            Continue to Onboarding
          </button>
        </form>

        <p className="text-sm text-[#525252] text-center">
          Already have an account?{' '}
          <Link to="/login" className="font-medium text-black hover:text-[#24B36B] transition-colors">
            Sign In
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
