import { PROFILE, type RoutePath } from '../data/portfolioData';

interface FooterProps {
  onNavigate: (route: RoutePath) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleLink = (event: React.MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="no-print border-t border-slate-800/80 bg-[#060A14]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 py-10 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <p className="text-sm font-semibold text-slate-100">{PROFILE.fullName}</p>
          <p className="text-xs text-slate-400">
            © 2026 {PROFILE.fullName} · {PROFILE.shortLocation}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-400">
          <a
            href="/"
            onClick={(e) => handleLink(e, '/')}
            className="transition-colors hover:text-slate-100 whitespace-nowrap"
          >
            Home
          </a>
          <a
            href="/experience"
            onClick={(e) => handleLink(e, '/experience')}
            className="transition-colors hover:text-slate-100 whitespace-nowrap"
          >
            Experience
          </a>
          <a
            href="/projects"
            onClick={(e) => handleLink(e, '/projects')}
            className="transition-colors hover:text-slate-100 whitespace-nowrap"
          >
            Projects
          </a>
          <a
            href="/about"
            onClick={(e) => handleLink(e, '/about')}
            className="transition-colors hover:text-slate-100 whitespace-nowrap"
          >
            About
          </a>
          <a
            href="/contact"
            onClick={(e) => handleLink(e, '/contact')}
            className="transition-colors hover:text-slate-100 whitespace-nowrap"
          >
            Contact
          </a>
          <a
            href={PROFILE.linkedinHref}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-sky-400 whitespace-nowrap"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
