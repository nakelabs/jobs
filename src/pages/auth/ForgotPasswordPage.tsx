import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { AuthLayout } from '../../components/layout';

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <AuthLayout role="talent">
      <div className="space-y-8">
        <div>
          <Link
            to="/login"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#525252] hover:text-black transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Sign In</span>
          </Link>
        </div>

        {submitted ? (
          <div className="border border-[#E5E5E5] rounded-xl p-6 bg-[#F5F5F5] space-y-3">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-black">
              <CheckCircle2 className="w-4 h-4 text-[#24B36B]" />
              <span>Reset link sent</span>
            </div>
            <p className="text-sm text-[#525252] leading-relaxed">
              If an account exists for <span className="font-medium text-black">{email}</span>, you will receive a password reset link shortly.
            </p>
            <div className="pt-2">
              <Link
                to="/login"
                className="inline-flex items-center justify-center rounded-lg bg-[#000000] px-4 py-2 text-sm font-medium text-white hover:bg-[#24B36B] transition-colors"
              >
                Return to Sign In
              </Link>
            </div>
          </div>
        ) : (
          <>
            <div className="space-y-2">
              <span className="font-mono text-xs uppercase tracking-wider text-[#525252]">
                Account Recovery
              </span>
              <h1 className="text-3xl font-medium tracking-[-0.015em] text-black">
                Reset your password
              </h1>
              <p className="text-sm text-[#525252] leading-relaxed">
                Enter the email address linked to your account and we will send you a reset link.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label htmlFor="resetEmail" className="block text-sm font-medium text-black">
                  Email Address
                </label>
                <input
                  id="resetEmail"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full rounded-lg border border-[#E5E5E5] bg-white px-3.5 py-2.5 text-sm text-black placeholder:text-[#A3A3A3] focus:border-black focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-[#000000] px-5 py-3 text-sm font-medium text-white hover:bg-[#24B36B] transition-colors cursor-pointer"
              >
                Send Reset Link
              </button>
            </form>
          </>
        )}
      </div>
    </AuthLayout>
  );
}
