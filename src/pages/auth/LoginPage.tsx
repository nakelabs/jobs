import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthLayout } from '../../components/layout';
import { useAuth, type UserRole } from '../../context/AuthContext';

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [previewRole, setPreviewRole] = useState<UserRole>('talent');

  // Dev helper: sign in directly as Talent or Employer to test both AppShell flows
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const user = login({ email, password, role: previewRole });
    navigate(user.role === 'employer' ? '/employer/dashboard' : '/dashboard');
  };

  const handleDemoLogin = (role: UserRole) => {
    const demoEmail =
      role === 'employer' ? 'employer@pillar.africa' : 'talent@pillar.africa';
    const user = login({ email: demoEmail, password: 'demo-password', role });
    navigate(user.role === 'employer' ? '/employer/dashboard' : '/dashboard');
  };

  return (
    <AuthLayout role={previewRole}>
      <div className="space-y-8">
        <div className="space-y-2">
          <span className="font-mono text-xs uppercase tracking-wider text-[#525252]">
            Sign In
          </span>
          <h1 className="text-3xl font-medium tracking-[-0.015em] text-black">
            Welcome back
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="loginEmail" className="block text-sm font-medium text-black">
              Email Address
            </label>
            <input
              id="loginEmail"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="w-full rounded-lg border border-[#E5E5E5] bg-white px-3.5 py-2.5 text-sm text-black placeholder:text-[#A3A3A3] focus:border-black focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label htmlFor="loginPassword" className="block text-sm font-medium text-black">
                Password
              </label>
              <Link
                to="/forgot-password"
                className="text-xs font-medium text-[#525252] hover:text-black transition-colors"
              >
                Forgot password?
              </Link>
            </div>
            <input
              id="loginPassword"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full rounded-lg border border-[#E5E5E5] bg-white px-3.5 py-2.5 text-sm text-black placeholder:text-[#A3A3A3] focus:border-black focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-[#000000] px-5 py-3 text-sm font-medium text-white hover:bg-[#24B36B] transition-colors cursor-pointer"
          >
            Sign In
          </button>
        </form>

        {/* Dev-only quick role switcher for testing both flows before FastAPI JWT is wired */}
        <div className="border-t border-[#E5E5E5] pt-6 space-y-3">
          <div className="font-mono text-[11px] uppercase tracking-wider text-[#525252]">
            Dev Preview • Quick Sign In
          </div>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onMouseEnter={() => setPreviewRole('talent')}
              onClick={() => handleDemoLogin('talent')}
              className="rounded-lg border border-[#E5E5E5] bg-[#F5F5F5] px-3 py-2 text-xs font-medium text-black hover:border-black transition-colors cursor-pointer"
            >
              Demo Talent
            </button>
            <button
              type="button"
              onMouseEnter={() => setPreviewRole('employer')}
              onClick={() => handleDemoLogin('employer')}
              className="rounded-lg border border-[#E5E5E5] bg-[#F5F5F5] px-3 py-2 text-xs font-medium text-black hover:border-black transition-colors cursor-pointer"
            >
              Demo Employer
            </button>
          </div>
        </div>

        <p className="text-sm text-[#525252] text-center">
          New to Jobs by Pillar?{' '}
          <Link to="/signup" className="font-medium text-black hover:text-[#24B36B] transition-colors">
            Create an account
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
