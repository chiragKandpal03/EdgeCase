import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';

export function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div className="min-w-0">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-300">
            <Sparkles className="h-3.5 w-3.5" />
            AI-Powered DSA & Interview Coach
          </span>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Stop memorizing solutions. Learn to spot every edge case.
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Practice DSA with 3-tier hints, Big-O complexity reviews, and timed mock
            interviews built for placement prep.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/problems"
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-500"
            >
              Start Practicing
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              to="/dashboard"
              className="inline-flex items-center rounded-lg border border-slate-700 px-5 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:border-slate-500 hover:text-white"
            >
              View Dashboard
            </Link>
          </div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900 p-5 shadow-lg">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3 text-xs text-slate-400">
            <span>Problem: Two Sum</span>
            <span className="rounded bg-emerald-500/10 px-2 py-0.5 text-emerald-400">
              Hint 1 of 3
            </span>
          </div>
          <p className="mt-4 text-sm text-slate-300">
            You checked every pair in <code className="text-indigo-300">O(n^2)</code> time.
            What data structure lets you look up the complement in constant time?
          </p>
          <div className="mt-4 rounded-lg border border-slate-800 bg-slate-950 p-3 font-mono text-xs text-slate-400">
            target - nums[i] → HashMap lookup: O(1)
          </div>
        </div>
      </div>
    </section>
  );
}