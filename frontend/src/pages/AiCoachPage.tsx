import { useState } from 'react';
import { Lock, Sparkles, Unlock } from 'lucide-react';

const initialCode = `class Solution {
    public int[] twoSum(int[] nums, int target) {
        for (int i = 0; i < nums.length; i++) {
            for (int j = i + 1; j < nums.length; j++) {
                if (nums[i] + nums[j] == target)
                    return new int[] { i, j };
            }
        }
        return new int[] {};
    }
}`;

export function AiCoachPage() {
  const [language, setLanguage] = useState('Java');
  const [code, setCode] = useState(initialCode);
  const [question, setQuestion] = useState('');
  const [hint3Unlocked, setHint3Unlocked] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);
  const [coachNote, setCoachNote] = useState(
    'Replace nested loops with a HashMap to drop lookup time to O(n).',
  );

  const handleAnalyze = () => {
    setAnalyzed(true);
    setCoachNote(
      question.trim()
        ? `Noted "${question.trim()}" — prioritize single-pass HashMap lookups and check duplicate indices.`
        : 'Nested loops detected: aim to trade O(n) extra space for O(n) time complexity.',
    );
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">AI Interview Coach</h1>
          <p className="mt-1 text-sm text-slate-400">
            Problem: Two Sum &middot; Easy &middot; Arrays
          </p>
        </div>

        <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1.5 text-xs font-medium text-indigo-300">
          <Sparkles className="h-3.5 w-3.5" />
          Mode: Hint Coach
        </span>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        <div className="min-w-0 rounded-xl border border-slate-800 bg-slate-900 p-5 sm:p-6 lg:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-base font-semibold text-white">Your Code Input</h2>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              aria-label="Select code language"
              className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-sm text-white focus:border-indigo-500 focus:outline-none"
            >
              <option value="Java">Java</option>
              <option value="C++">C++</option>
              <option value="Python">Python</option>
            </select>
          </div>

          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            rows={12}
            spellCheck={false}
            className="mt-4 w-full rounded-lg border border-slate-800 bg-slate-950 p-4 font-mono text-xs leading-relaxed text-slate-200 focus:border-indigo-500 focus:outline-none sm:text-sm"
          />

          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Optional: Ask a follow-up question..."
            className="mt-4 w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
          />

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setHint3Unlocked(true)}
              className="rounded-lg border border-slate-700 px-4 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:border-indigo-400 hover:text-white"
            >
              {hint3Unlocked ? 'All Hints Unlocked' : 'Get Next Hint'}
            </button>
            <button
              type="button"
              onClick={handleAnalyze}
              className="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-500"
            >
              Analyze Big-O
            </button>
          </div>
        </div>

        <div className="min-w-0 rounded-xl border border-slate-800 bg-slate-900 p-5 sm:p-6 lg:col-span-6">
          <h2 className="text-base font-semibold text-white">Progressive 3-Tier Hints</h2>

          <div className="mt-4 flex flex-col gap-3">
            <div className="rounded-lg border border-slate-800 bg-slate-950 p-4">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-semibold text-white">Hint 1: Direction</p>
                <span className="inline-flex items-center gap-1 text-xs text-emerald-400">
                  <Unlock className="h-3.5 w-3.5" />
                  Unlocked
                </span>
              </div>
              <p className="mt-1.5 text-sm text-slate-300">
                Checking every pair is <code className="text-indigo-300">O(n^2)</code>. How
                can you recall numbers you have already seen?
              </p>
            </div>

            <div className="rounded-lg border border-slate-800 bg-slate-950 p-4">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-semibold text-white">Hint 2: Data Structure</p>
                <span className="inline-flex items-center gap-1 text-xs text-emerald-400">
                  <Unlock className="h-3.5 w-3.5" />
                  Unlocked
                </span>
              </div>
              <p className="mt-1.5 text-sm text-slate-300">
                Store each value and its index in a HashMap so you can look up{' '}
                <code className="text-indigo-300">target - nums[i]</code> in O(1) time.
              </p>
            </div>

            <div
              className={`rounded-lg border p-4 ${
                hint3Unlocked
                  ? 'border-slate-800 bg-slate-950'
                  : 'border-dashed border-slate-700 bg-slate-950/60'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-semibold text-white">Hint 3: Edge Cases</p>
                <span
                  className={`inline-flex items-center gap-1 text-xs ${
                    hint3Unlocked ? 'text-emerald-400' : 'text-slate-400'
                  }`}
                >
                  {hint3Unlocked ? (
                    <>
                      <Unlock className="h-3.5 w-3.5" />
                      Unlocked
                    </>
                  ) : (
                    <>
                      <Lock className="h-3.5 w-3.5" />
                      Locked
                    </>
                  )}
                </span>
              </div>
              <p className="mt-1.5 text-sm text-slate-300">
                {hint3Unlocked
                  ? 'Check for the complement before inserting the current element so you never reuse the same index on duplicates like [3, 3].'
                  : 'Click "Get Next Hint" to reveal duplicate and index-reuse checks.'}
              </p>
            </div>
          </div>

          <h3 className="mt-6 text-sm font-semibold text-white">
            Complexity &amp; Edge-Case Review
          </h3>
          <div className="mt-2 rounded-lg border border-slate-800 bg-slate-950 p-4 font-mono text-xs leading-relaxed text-slate-300">
            <p>Time: O(n^2) &rarr; Target: O(n)</p>
            <p className="mt-1">Space: O(1) &rarr; Target: O(n)</p>
            <p className="mt-2 font-sans text-sm text-slate-300">
              <span className="font-semibold text-indigo-300">
                {analyzed ? 'Updated Feedback:' : 'Feedback:'}
              </span>{' '}
              {coachNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}