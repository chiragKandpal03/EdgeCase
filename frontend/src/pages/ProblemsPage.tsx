import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';

interface Problem {
  id: string;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  topic: string;
  description: string;
  example: string;
  constraints: string;
  starterCode: string;
}

const problems: Problem[] = [
  {
    id: 'two-sum',
    title: 'Two Sum',
    difficulty: 'Easy',
    topic: 'Arrays',
    description:
      'Given an array of integers nums and an integer target, return indices of the two numbers that add up to target. You may assume each input has exactly one solution.',
    example: 'Input: nums = [2, 7, 11, 15], target = 9  |  Output: [0, 1]',
    constraints: '2 <= nums.length <= 10^4',
    starterCode: `class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        // Write your approach here...\n        return new int[] {};\n    }\n}`,
  },
  {
    id: 'valid-parentheses',
    title: 'Valid Parentheses',
    difficulty: 'Easy',
    topic: 'Stacks',
    description:
      'Given a string containing only parentheses characters, determine whether every opening bracket is closed by the same type in the correct order.',
    example: 'Input: s = "()[]{}"  |  Output: true',
    constraints: '1 <= s.length <= 10^4',
    starterCode: `class Solution {\n    public boolean isValid(String s) {\n        // Use a stack to track open brackets...\n        return false;\n    }\n}`,
  },
  {
    id: 'buy-sell-stock',
    title: 'Buy & Sell Stock',
    difficulty: 'Easy',
    topic: 'Arrays',
    description:
      'Given daily stock prices, pick one day to buy and a future day to sell to maximize profit. Return 0 if no profit is possible.',
    example: 'Input: prices = [7, 1, 5, 3, 6, 4]  |  Output: 5',
    constraints: '1 <= prices.length <= 10^5',
    starterCode: `class Solution {\n    public int maxProfit(int[] prices) {\n        // Track the minimum price seen so far...\n        return 0;\n    }\n}`,
  },
  {
    id: 'level-order',
    title: 'Binary Tree Level Order',
    difficulty: 'Medium',
    topic: 'Trees',
    description:
      'Return the level-order traversal of a binary tree node values from left to right, level by level.',
    example: 'Input: root = [3, 9, 20, null, null, 15, 7]  |  Output: [[3], [9, 20], [15, 7]]',
    constraints: '0 <= number of nodes <= 2000',
    starterCode: `class Solution {\n    // Traverse each level using a Queue...\n}`,
  },
  {
    id: 'merge-intervals',
    title: 'Merge Intervals',
    difficulty: 'Medium',
    topic: 'Sorting',
    description:
      'Given an array of intervals [start, end], merge all overlapping intervals and return an array of non-overlapping intervals.',
    example: 'Input: [[1,3],[2,6],[8,10]]  |  Output: [[1,6],[8,10]]',
    constraints: '1 <= intervals.length <= 10^4',
    starterCode: `class Solution {\n    public int[][] merge(int[][] intervals) {\n        // Sort intervals by start time first...\n        return intervals;\n    }\n}`,
  },
];

export function ProblemsPage() {
  const [selectedId, setSelectedId] = useState(problems[0].id);
  const [search, setSearch] = useState('');
  const [language, setLanguage] = useState('Java');
  const [status, setStatus] = useState('Ready');
  const [codeById, setCodeById] = useState<Record<string, string>>({});

  const filtered = problems.filter((problem) => {
    const query = search.trim().toLowerCase();
    return (
      problem.title.toLowerCase().includes(query) ||
      problem.topic.toLowerCase().includes(query) ||
      problem.difficulty.toLowerCase().includes(query)
    );
  });

  const selected = problems.find((p) => p.id === selectedId) ?? problems[0];
  const currentCode = codeById[selected.id] ?? selected.starterCode;

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="grid gap-6 lg:grid-cols-12">
        <aside className="min-w-0 lg:col-span-4">
          <h1 className="text-3xl font-bold text-white">DSA Problems</h1>

          <div className="relative mt-4">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search problems or topics..."
              className="w-full rounded-lg border border-slate-700 bg-slate-900 py-2.5 pl-9 pr-3 text-sm text-white placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <div className="mt-4 flex flex-col gap-3 rounded-xl border border-slate-800 bg-slate-900 p-3">
            {filtered.map((problem) => {
              const active = problem.id === selected.id;
              return (
                <button
                  key={problem.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(problem.id);
                    setStatus('Ready');
                  }}
                  className={`rounded-lg border px-4 py-3 text-left transition-colors ${
                    active
                      ? 'border-indigo-500/70 bg-indigo-500/10'
                      : 'border-slate-800 bg-slate-950 hover:border-slate-700'
                  }`}
                >
                  <p className="text-sm font-semibold text-white">{problem.title}</p>
                  <p className="mt-0.5 text-xs text-slate-400">
                    {problem.difficulty} &middot; {problem.topic}
                  </p>
                </button>
              );
            })}

            {filtered.length === 0 && (
              <p className="px-2 py-4 text-center text-xs text-slate-400">
                No matching problems found.
              </p>
            )}

            <p className="border-t border-slate-800 pt-2 text-center text-xs text-slate-400">
              Showing {filtered.length} of 50 problems
            </p>
          </div>
        </aside>

        <div className="flex min-w-0 flex-col gap-6 lg:col-span-8">
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-5 sm:p-6">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-2xl font-bold text-white">{selected.title}</h2>
              <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-400">
                {selected.difficulty}
              </span>
              <span className="rounded-full border border-slate-700 bg-slate-950 px-2.5 py-0.5 text-xs font-medium text-slate-300">
                {selected.topic}
              </span>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              {selected.description}
            </p>

            <div className="mt-4 overflow-x-auto rounded-lg border border-slate-800 bg-slate-950 p-4 font-mono text-xs text-slate-300">
              <p className="font-sans text-xs font-semibold text-slate-200">Example 1:</p>
              <p className="mt-1.5">{selected.example}</p>
              <p className="mt-2 text-slate-400">Constraints: {selected.constraints}</p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-base font-semibold text-white">Code Editor</h3>

              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                aria-label="Select programming language"
                className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-sm text-white focus:border-indigo-500 focus:outline-none"
              >
                <option value="Java">Java</option>
                <option value="C++">C++</option>
                <option value="Python">Python</option>
                <option value="JavaScript">JavaScript</option>
              </select>
            </div>

            <textarea
              value={currentCode}
              onChange={(e) =>
                setCodeById((prev) => ({ ...prev, [selected.id]: e.target.value }))
              }
              rows={9}
              spellCheck={false}
              className="mt-4 w-full rounded-lg border border-slate-800 bg-slate-950 p-4 font-mono text-xs leading-relaxed text-slate-200 focus:border-indigo-500 focus:outline-none sm:text-sm"
            />

            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-slate-400">Status: {status}</p>

              <div className="flex flex-wrap gap-3">
                <Link
                  to="/coach"
                  className="inline-flex items-center justify-center rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-indigo-400 hover:text-white"
                >
                  Get AI Hint
                </Link>
                <button
                  type="button"
                  onClick={() =>
                    setStatus(`Draft saved locally (${language}) — backend runner connects soon`)
                  }
                  className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-indigo-500"
                >
                  Run / Submit
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}