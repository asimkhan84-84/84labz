import StatItem from '@/components/ui/StatItem';

export default function StatsRow({
  stats,
}: {
  stats: { value: string; label: string }[];
}) {
  return (
    <section className="px-4 sm:px-6">
      <div className="mx-auto max-w-5xl rounded-2xl border border-border bg-surface/50 px-6 py-10 sm:px-12">
        <div className="grid grid-cols-2 gap-y-8 sm:grid-cols-4 sm:gap-y-0">
          {stats.map((stat, i) => (
            <StatItem key={stat.label} value={stat.value} label={stat.label} delay={i * 0.06} />
          ))}
        </div>
      </div>
    </section>
  );
}
