import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

interface WorkspaceViewProps {
  title: string;
  tag: string;
  description: string;
  isKobo?: boolean;
  actionLabel?: string;
  actionTo?: string;
}

export function WorkspaceView({
  title,
  tag,
  description,
  isKobo,
  actionLabel,
  actionTo,
}: WorkspaceViewProps) {
  const { user } = useAuth();

  return (
    <div className="space-y-8">
      <div className="border-b border-[#E5E5E5] pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <span
            className={`inline-block font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-full ${
              isKobo
                ? 'bg-[#55DB9C] text-black font-bold'
                : 'border border-[#E5E5E5] bg-[#F5F5F5] text-[#525252]'
            }`}
          >
            {tag}
          </span>
          <h1 className="text-3xl font-medium tracking-[-0.015em] text-black">
            {title}
          </h1>
          <p className="text-sm md:text-base text-[#525252] max-w-2xl">
            {description}
          </p>
        </div>

        {actionLabel && actionTo && (
          <Link
            to={actionTo}
            className="inline-flex items-center justify-center rounded-lg bg-[#000000] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#F59E0B] hover:text-black transition-colors whitespace-nowrap"
          >
            {actionLabel}
          </Link>
        )}
      </div>

      <div className="border border-[#E5E5E5] rounded-xl p-6 bg-[#F5F5F5]/50 space-y-2">
        <div className="font-mono text-xs uppercase tracking-wider text-[#525252]">
          Active Session
        </div>
        <div className="text-sm text-black">
          Signed in as <span className="font-medium">{user?.fullName}</span> ({user?.email})
        </div>
      </div>
    </div>
  );
}
