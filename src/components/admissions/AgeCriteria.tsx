import { AGE_CRITERIA, DOCUMENTS_REQUIRED } from '@/lib/data/admissions';

export default function AgeCriteria() {
  return (
    <section className="py-12 bg-[#E8F1FD]/40 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
        {/* Age criteria */}
        <div className="bg-white rounded-3xl shadow-card overflow-hidden border border-[#DDE6F8]">
          <div className="bg-gradient-to-r from-[#1352CC] to-[#38C2F5] px-6 py-4">
            <h3 className="font-display font-bold text-white text-xl">📏 Age Criteria</h3>
            <p className="text-white/70 text-xs mt-1">As of 1st June of the academic year</p>
          </div>
          <div>
            {AGE_CRITERIA.map((row, i) => (
              <div
                key={row.className}
                className={`flex justify-between items-center px-6 py-3.5 text-sm ${i % 2 === 0 ? 'bg-white' : 'bg-[#F8FAFF]'} ${i > 0 ? 'border-t border-[#DDE6F8]' : ''}`}
              >
                <span className="font-semibold text-[#0D1B40]">{row.className}</span>
                <span className="text-[#1352CC] font-bold">{row.age}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Documents required */}
        <div className="bg-white rounded-3xl shadow-card overflow-hidden border border-[#DDE6F8]">
          <div className="bg-gradient-to-r from-[#E91E8C] to-[#9C27B0] px-6 py-4">
            <h3 className="font-display font-bold text-white text-xl">📁 Documents Required</h3>
            <p className="text-white/70 text-xs mt-1">Please bring originals and one photocopy each</p>
          </div>
          <ul className="px-6 py-4 space-y-3">
            {DOCUMENTS_REQUIRED.map((doc, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-[#5A6A8A]">
                <span className="text-[#E91E8C] mt-0.5 flex-shrink-0">✓</span>
                {doc}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
