import StatsCounter from '@/components/ui/StatsCounter';
import WaveDivider from '@/components/ui/WaveDivider';
import { STATS } from '@/lib/data/school';

export default function StatsSection() {
  return (
    <section className="bg-[#081640] -mt-1">
      <WaveDivider fillColor="#081640" position="top" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
          {STATS.map((stat, i) => (
            <StatsCounter key={stat.label} {...stat} delay={i * 0.1} />
          ))}
        </div>
      </div>

      <WaveDivider fillColor="#FFFDF8" position="bottom" />
    </section>
  );
}
