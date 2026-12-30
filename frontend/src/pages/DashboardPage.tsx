import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock, Flame, Trophy } from 'lucide-react';

const stats = [
  { label: 'Problems Solved', value: '12 / 50', icon: CheckCircle2 },
  { label: 'Current Streak', value: '4 days', icon: Flame },
  { label: 'Mock Sessions', value: '3 completed', icon: Trophy },
];

const recentAttempts = [
  { title: 'Two Sum', topic: 'Arrays', mode: 'Hint 1 used', status: 'Solved' },
  { title: 'Valid Parentheses', topic: 'Stacks', mode: 'Hint 2 used', status: 'Solved' },
  { title: 'Binary Tree Level Order', topic: 'Trees', mode: 'Mock Mode', status: 'In Progress' },
];

const weakTopics = ['Arrays', 'Dynamic Programming', 'Graphs'];

export function DashboardPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Dashboard</h1>
          <p className="mt-1 text-sm text-slate-400">
            Track your solved problems, daily streak, and recent sessions.
          </p>
        </div>

        <Link
          to="/problems"
          className="inline-flex w-fit items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-500"
        >
          Practice Next
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="rounded-xl border border-slate-800 bg-slate-900 p-6"
            >
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-sm font-medium">{stat.label}</span>
                <Icon className="h-5 w-5 text-indigo-400" />
              </div>
              <p className="mt-3 text-3xl font-bold text-white">{stat.value}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-8 rounded-xl border border-slate-800 bg-slate-900 p-5 sm:p-6">
        <h2 className="text-lg font-semibold text-white">Recent Attempts</h2>

        <div className="mt-4 flex flex-col gap-3">
          {recentAttempts.map((item) => {
            const solved = item.status === 'Solved';
            return (
              <div
                key={item.title}
                className="flex flex-col gap-2 rounded-lg border border-slate-800 bg-slate-950 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <p className="font-medium text-white">{item.title}</p>
                  <p className="text-xs text-slate-400">
                    {item.topic} &middot; {item.mode}
                  </p>
                </div>

                <span
                  className={`inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
                    solved
                      ? 'bg-emerald-500/10 text-emerald-400'
                      : 'bg-amber-500/10 text-amber-300'
                  }`}
                >
                  {solved ? (
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  ) : (
                    <Clock className="h-3.5 w-3.5" />
                  )}
                  {item.status}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3 rounded-xl border border-slate-800 bg-slate-900 px-5 py-4">
        <span className="text-sm font-medium text-slate-300">Weak Topics to Revise:</span>
        {weakTopics.map((topic) => (
          <Link
            key={topic}
            to="/problems"
            className="rounded-md border border-slate-700 bg-slate-950 px-3 py-1 text-xs font-medium text-indigo-300 transition-colors hover:border-indigo-500"
          >
            {topic}
          </Link>
        ))}
      </div>
    </section>
  );
}