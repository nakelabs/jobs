const FOOTER_LINKS = [
  { label: 'Pillar', href: '#pillar' },
  { label: 'Pillar Buy', href: '#pillar-buy' },
  { label: 'Kobo by Pillar', href: '#kobo' },
  { label: 'Privacy', href: '#privacy' },
  { label: 'Terms', href: '#terms' },
];

export function Footer() {
  return (
    <footer className="py-8 bg-transparent">
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <p className="text-sm text-[#525252]">
          © 2026 Jobs by Pillar • Pillar Technologies
        </p>

        <nav className="flex flex-wrap items-center gap-6" aria-label="Footer navigation">
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm text-[#525252] hover:text-black transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
