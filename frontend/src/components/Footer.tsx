import { Link } from 'react-router-dom';
import { Code2, ExternalLink, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="w-full border-t border-slate-800 bg-slate-950">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <Link to="/" className="flex items-center gap-2 font-semibold text-white">
            <Code2 className="h-5 w-5 text-indigo-400" />
            <span>EdgeCase</span>
          </Link>
          <p className="mt-1 text-xs text-slate-400">
            © 2026–2027 EdgeCase. Built for TBI-GEU AI-Assisted FSD.
          </p>
        </div>

        <div className="flex flex-wrap gap-5 text-sm text-slate-400">
          <Link to="/dashboard" className="hover:text-white">
            Dashboard
          </Link>
          <Link to="/problems" className="hover:text-white">
            Problems
          </Link>
          <Link to="/coach" className="hover:text-white">
            AI Coach
          </Link>
          <Link to="/login" className="hover:text-white">
            Login
          </Link>
        </div>

        <div className="flex items-center gap-4 text-sm text-slate-400">
          <a
            href="https://github.com/chiragKandpal03/EdgeCase"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 hover:text-white"
          >
            GitHub
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <a
            href="#contact"
            aria-label="Contact placeholder"
            className="inline-flex items-center gap-1 hover:text-white"
          >
            <Mail className="h-4 w-4" />
            <span>Contact</span>
          </a>
        </div>
      </div>
    </footer>
  );
}