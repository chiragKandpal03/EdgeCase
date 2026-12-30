import { Gauge, Lightbulb, Mic } from 'lucide-react';
import { Card } from '../components/Card';
import { Hero } from '../components/Hero';

export function HomePage() {
  return (
    <div className="bg-slate-950">
      <Hero />

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="grid gap-6 md:grid-cols-3">
          <Card
            title="Progressive Hints"
            description="Unlock 3-tier nudges on direction, data structures, and edge cases without spoiling the full solution."
            icon={<Lightbulb className="h-5 w-5" />}
            actionLabel="Try AI Coach"
            actionTo="/coach"
          />
          <Card
            title="Big-O Reviews"
            description="Check your time and space complexity after each draft and spot cleaner approaches faster."
            icon={<Gauge className="h-5 w-5" />}
            actionLabel="Open Problems"
            actionTo="/problems"
          />
          <Card
            title="Mock Interviews"
            description="Track solved problems, daily streaks, and weak topics to focus on before placements."
            icon={<Mic className="h-5 w-5" />}
            actionLabel="View Dashboard"
            actionTo="/dashboard"
          />
        </div>
      </section>
    </div>
  );
}