import { type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { type UserRole } from '../../context/AuthContext';
import { PillarWordmark } from './PillarWordmark';

interface AuthLayoutProps {
  role?: UserRole;
  children: ReactNode;
}

export function AuthLayout({ role = 'talent', children }: AuthLayoutProps) {
  const statement =
    role === 'employer'
      ? 'Skip 500 unverified CVs. Hire experts vetted by AI and practical tests.'
      : 'Prove your expertise once. Match with high-trust roles across Africa.';

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-transparent text-black">
      {/* Left Dark Editorial Panel */}
      <aside
        className="lg:col-span-5 bg-[#0A0A0A] text-white p-8 md:p-12 flex flex-col justify-between min-h-[240px] lg:min-h-screen relative overflow-hidden"
        style={{
          backgroundImage:
            'radial-gradient(32rem 28rem at 15% 85%, rgba(36, 179, 107, 0.14), transparent 70%)',
        }}
      >
        <div className="relative z-10">
          <Link to="/" className="inline-flex items-center">
            <PillarWordmark theme="dark" />
          </Link>
        </div>

        <div className="relative z-10 py-10 lg:py-0 max-w-md space-y-4">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#55DB9C]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#24B36B]" aria-hidden="true" />
            <span>{role === 'employer' ? 'FOR EMPLOYERS' : 'FOR TALENT'}</span>
          </div>
          <p className="text-2xl md:text-3xl font-normal tracking-normal leading-snug text-white">
            {statement}
          </p>
        </div>

        <div className="relative z-10 font-mono text-[11px] uppercase tracking-wider text-white/50">
          40-MIN TWO-STAGE VETTING • POWERED BY PILLAR
        </div>
      </aside>

      {/* Right Frosted Glass Form Container */}
      <main className="lg:col-span-7 bg-transparent flex items-center justify-center p-6 sm:p-10 md:p-16">
        <div className="w-full max-w-md rounded-2xl border border-black/10 bg-white/65 backdrop-blur-xl p-7 sm:p-9 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.9),0_12px_32px_-12px_rgba(0,0,0,0.08)]">
          {children}
        </div>
      </main>
    </div>
  );
}
