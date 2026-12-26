import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { PillarWordmark } from './PillarWordmark';

type NavItem =
  | { kind: 'route'; label: string; to: string }
  | { kind: 'hash'; label: string; hash: string };

const NAV_LINKS: NavItem[] = [
  { kind: 'route', label: 'Open Roles', to: '/jobs' },
  { kind: 'hash', label: 'Domains', hash: '#domains' },
  { kind: 'hash', label: 'How It Works', hash: '#how-it-works' },
  { kind: 'route', label: 'For Employers', to: '/employers/post-a-role' },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const lastScrollY = useRef(0);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 16);

      if (currentScrollY <= 16) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY.current && currentScrollY > 72) {
        setIsVisible(false);
      } else if (currentScrollY < lastScrollY.current) {
        setIsVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSectionNav = (hash: string) => {
    setMobileMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const showHeader = isVisible || mobileMenuOpen;

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ease-out ${
        showHeader ? 'translate-y-0' : '-translate-y-full'
      } ${
        isScrolled
          ? 'bg-white/35 backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-[72px] flex items-center justify-between gap-8">
        <div className="flex items-center gap-10">
          <Link to="/" className="whitespace-nowrap">
            <PillarWordmark />
          </Link>

          <nav className="hidden md:flex items-center gap-7" aria-label="Primary navigation">
            {NAV_LINKS.map((link) =>
              link.kind === 'route' ? (
                <Link
                  key={link.label}
                  to={link.to}
                  className="text-sm font-medium text-[#525252] hover:text-black transition-colors"
                >
                  {link.label}
                </Link>
              ) : (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => handleSectionNav(link.hash)}
                  className="text-sm font-medium text-[#525252] hover:text-black transition-colors cursor-pointer"
                >
                  {link.label}
                </button>
              )
            )}
          </nav>
        </div>

        <div className="hidden md:flex items-center gap-2.5">
          <Link
            to="/login"
            className="inline-flex items-center justify-center rounded-lg border border-[#E5E5E5] bg-white px-4 py-2 text-sm font-medium text-black hover:border-black transition-colors"
          >
            Sign In
          </Link>
          <Link
            to="/signup"
            className="inline-flex items-center justify-center rounded-lg bg-[#000000] px-4 py-2 text-sm font-medium text-white hover:bg-[#24B36B] transition-colors"
          >
            Get Started
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center p-2 text-black hover:bg-[#F5F5F5] rounded-lg transition-colors"
          aria-expanded={mobileMenuOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E5E5E5] bg-white px-6 py-5 space-y-4">
          <nav className="flex flex-col space-y-3" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) =>
              link.kind === 'route' ? (
                <Link
                  key={link.label}
                  to={link.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm font-medium text-[#525252] hover:text-black transition-colors py-1"
                >
                  {link.label}
                </Link>
              ) : (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => handleSectionNav(link.hash)}
                  className="text-sm font-medium text-[#525252] hover:text-black transition-colors py-1 text-left"
                >
                  {link.label}
                </button>
              )
            )}
          </nav>
          <div className="pt-3 border-t border-[#E5E5E5] grid grid-cols-2 gap-3">
            <Link
              to="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center rounded-lg border border-[#E5E5E5] bg-white px-4 py-2 text-sm font-medium text-black hover:border-black transition-colors"
            >
              Sign In
            </Link>
            <Link
              to="/signup"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center rounded-lg bg-[#000000] px-4 py-2 text-sm font-medium text-white hover:bg-[#24B36B] transition-colors"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
