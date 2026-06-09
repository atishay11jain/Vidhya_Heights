import { SCHOOL_TIMINGS } from '@/lib/data/classes';

export default function SchoolTimings() {
  return (
    <section className="py-20 bg-[#FFFDF8] px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <span className="inline-block text-xs font-bold uppercase tracking-widest bg-[#E8F1FD] text-[#1352CC] px-4 py-1.5 rounded-full mb-4">
            🕐 School Timings
          </span>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-[#0D1B40]">
            Class Schedule
          </h2>
        </div>

        <div className="bg-white rounded-3xl shadow-card-hover overflow-hidden border border-[#DDE6F8]">
          {/* Table header */}
          <div className="grid grid-cols-4 bg-gradient-to-r from-[#081640] to-[#1352CC] text-white text-xs font-bold uppercase tracking-wider">
            {['Class', 'School Hours', 'Working Days', 'Assembly'].map((h) => (
              <div key={h} className="px-4 py-4">{h}</div>
            ))}
          </div>

          {SCHOOL_TIMINGS.map((row, i) => (
            <div
              key={row.className}
              className={`grid grid-cols-4 text-sm ${i % 2 === 0 ? 'bg-white' : 'bg-[#F8FAFF]'} border-t border-[#DDE6F8]`}
            >
              <div className="px-4 py-4 font-semibold text-[#0D1B40]">{row.className}</div>
              <div className="px-4 py-4 text-[#1352CC] font-semibold">{row.hours}</div>
              <div className="px-4 py-4 text-[#5A6A8A]">{row.days}</div>
              <div className="px-4 py-4 text-[#5A6A8A]">{row.assembly}</div>
            </div>
          ))}
        </div>

        <p className="text-center text-xs text-[#5A6A8A] mt-4">
          * Sunday is a holiday. Timings may vary during exam periods.
        </p>
      </div>
    </section>
  );
}
