import { useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowUpRight,
  Briefcase,
  ClipboardCheck,
  LayoutDashboard,
  LogOut,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  PlusCircle,
  ShieldCheck,
  User,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { PillarWordmark } from './PillarWordmark';

interface NavItem {
  label: string;
  to: string;
  icon: typeof LayoutDashboard;
  koboDot?: boolean;
  end?: boolean;
}

const TALENT_NAV: NavItem[] = [
  { label: 'Overview', to: '/dashboard', icon: LayoutDashboard, end: true },
  { label: 'My Profile', to: '/profile', icon: User },
  { label: 'Explore Roles', to: '/jobs', icon: Briefcase },
  { label: 'My Vetting', to: '/interview/software', icon: ShieldCheck },
  { label: 'Verified Income', to: '/dashboard/income', icon: Wallet, koboDot: true },
];

const EMPLOYER_NAV: NavItem[] = [
  { label: 'Overview', to: '/employer/dashboard', icon: LayoutDashboard, end: true },
  { label: 'Post a Role', to: '/employer/post', icon: PlusCircle },
  { label: 'Active Roles', to: '/employer/roles', icon: ClipboardCheck },
  { label: 'Shortlists', to: '/employer/shortlists', icon: Users },
];

function getInitials(name?: string): string {
  if (!name) return 'JP';
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function AppShell() {
  const { user, role, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  const navItems = role === 'employer' ? EMPLOYER_NAV : TALENT_NAV;
  const homePath = role === 'employer' ? '/employer/dashboard' : '/dashboard';
  const initials = getInitials(user?.fullName);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const renderNavLinks = (isCollapsed: boolean, onNavigate?: () => void) => (
    <nav className="space-y-1" aria-label="Workspace navigation">
      {navItems.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            title={isCollapsed ? item.label : undefined}
            onClick={onNavigate}
            className={({ isActive }) =>
              `group relative flex items-center ${
                isCollapsed ? 'justify-center px-2.5' : 'justify-between px-3'
              } py-2.5 rounded-lg text-sm transition-all ${
                isActive
                  ? 'bg-white/75 backdrop-blur-md text-black font-medium border border-black/10 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.9),0_2px_8px_rgba(0,0,0,0.04)]'
                  : 'text-[#525252] font-normal border border-transparent hover:bg-white/45 hover:text-black'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span className="flex items-center gap-3">
                  <Icon
                    className={`w-4 h-4 shrink-0 transition-colors ${
                      isActive ? 'text-black' : 'text-[#737373] group-hover:text-black'
                    }`}
                  />
                  {!isCollapsed && <span>{item.label}</span>}
                </span>
                {item.koboDot && (
                  <span
                    className={`h-2 w-2 rounded-full bg-[#55DB9C] shrink-0 ${
                      isCollapsed ? 'absolute top-2 right-2' : ''
                    }`}
                    title="Connected to Kobo"
                    aria-label="Connected to Kobo"
                  />
                )}
              </>
            )}
          </NavLink>
        );
      })}
    </nav>
  );

  const renderSidebarContent = (isCollapsed: boolean, onNavigate?: () => void) => (
    <>
      <div className="space-y-4">
        {!onNavigate && (
          <div
            className={`flex items-center ${
              isCollapsed ? 'justify-center' : 'justify-between px-1'
            }`}
          >
            {!isCollapsed && (
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#737373]">
                Workspace
              </span>
            )}
            <button
              type="button"
              onClick={() => setCollapsed((prev) => !prev)}
              title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              className="p-1.5 rounded-lg text-[#525252] hover:bg-white hover:text-black transition-colors cursor-pointer"
            >
              {isCollapsed ? (
                <PanelLeftOpen className="w-4 h-4 shrink-0" />
              ) : (
                <PanelLeftClose className="w-4 h-4 shrink-0" />
              )}
            </button>
          </div>
        )}

        {/* Compact Workspace Identity Card */}
        <div
          className={`rounded-xl border border-black/10 bg-white/60 backdrop-blur-md shadow-[inset_0_1px_0_0_rgba(255,255,255,0.85)] p-2.5 flex items-center ${
            isCollapsed ? 'justify-center' : 'gap-3'
          }`}
          title={isCollapsed ? `${user?.fullName ?? 'Account'}` : undefined}
        >
          <div className="h-9 w-9 rounded-lg bg-[#000000] text-white font-mono text-xs font-medium flex items-center justify-center shrink-0">
            {initials}
          </div>
          {!isCollapsed && (
            <div className="min-w-0">
              <div className="text-xs font-medium text-black truncate">
                {user?.fullName ?? 'Account'}
              </div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-[#525252] truncate">
                {role === 'employer'
                  ? user?.companyName || 'Employer'
                  : user?.domainTrack || 'Talent'}
              </div>
            </div>
          )}
        </div>

        {/* Navigation Section */}
        <div className="space-y-2">
          {!isCollapsed && (
            <div className="font-mono text-[10px] uppercase tracking-wider text-[#737373] px-3">
              Menu
            </div>
          )}
          {renderNavLinks(isCollapsed, onNavigate)}
        </div>
      </div>

      {/* Bottom Ecosystem Link */}
      <div className="pt-4 border-t border-[#E5E5E5]">
        <Link
          to="/"
          title={isCollapsed ? 'Public Site' : undefined}
          onClick={onNavigate}
          className={`flex items-center ${
            isCollapsed ? 'justify-center px-2.5' : 'justify-between px-3'
          } py-2 rounded-lg text-xs font-medium text-[#525252] hover:bg-white/70 hover:text-black transition-colors`}
        >
          {!isCollapsed && <span>Public Site</span>}
          <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
        </Link>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-transparent text-black flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 h-16 bg-white/40 backdrop-blur-xl border-b border-black/10 px-4 sm:px-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 rounded-lg text-black hover:bg-[#F5F5F5] transition-colors"
            aria-label="Open navigation drawer"
          >
            <Menu className="w-5 h-5" />
          </button>

          <Link to={homePath} className="whitespace-nowrap">
            <PillarWordmark />
          </Link>

          <span className="hidden sm:inline-block font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded border border-[#E5E5E5] bg-[#F5F5F5] text-[#525252]">
            {role === 'employer' ? 'EMPLOYER' : 'TALENT'}
          </span>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E5E5] bg-white px-3 py-1.5 text-xs font-medium text-black hover:border-black transition-colors cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign Out</span>
        </button>
      </header>

      <div className="flex-1 flex">
        {/* Desktop Sidebar (sticky, collapsible frosted rail) */}
        <aside
          className={`hidden lg:flex lg:flex-col lg:justify-between lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] lg:overflow-y-auto shrink-0 border-r border-black/10 bg-white/35 backdrop-blur-xl shadow-[inset_0_1px_0_0_rgba(255,255,255,0.6)] transition-[width,padding] duration-200 ease-out ${
            collapsed ? 'w-[72px] p-3' : 'w-64 p-4'
          }`}
        >
          {renderSidebarContent(collapsed)}
        </aside>

        {/* Mobile Drawer */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div
              className="fixed inset-0 bg-black/25 backdrop-blur-xs"
              onClick={() => setSidebarOpen(false)}
              aria-hidden="true"
            />
            <aside className="relative z-10 w-64 max-w-[80vw] bg-white/65 backdrop-blur-xl border-r border-black/10 p-4 flex flex-col justify-between h-full">
              <div className="flex items-center justify-between mb-4 px-1">
                <PillarWordmark />
                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-white transition-colors"
                  aria-label="Close navigation drawer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="flex-1 flex flex-col justify-between">
                {renderSidebarContent(false, () => setSidebarOpen(false))}
              </div>
            </aside>
          </div>
        )}

        {/* Main Workspace Content */}
        <main className="flex-1 bg-transparent p-6 md:p-10">
          <div key={location.pathname} className="max-w-5xl mx-auto glass-page-transition">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
