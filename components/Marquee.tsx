'use client';

export default function Marquee() {
  const row1Items = [
    'Python',
    'Java',
    'C++',
    'JavaScript',
    'Next.js',
    'FastAPI',
    'Dialogflow ES',
    'Kommunicate.ai',
    'n8n',
    'Generative AI',
    'Data Analysis',
  ];

  const row2Items = [
    'BSCS Student',
    'DUET \'29',
    'AI & GenAI Enthusiast',
    'Aspiring AI Engineer',
    'S.M.I.T Graduate',
    'Always Learning',
    'Always Building',
  ];

  // Double the items for seamless infinite scroll
  const doubleRow1 = [...row1Items, ...row1Items, ...row1Items];
  const doubleRow2 = [...row2Items, ...row2Items, ...row2Items];

  return (
    <section className="marquee-container relative py-12 md:py-20 overflow-hidden bg-bg/40 border-y border-surface-light select-none">
      {/* Cinematic side fades */}
      <div className="absolute top-0 bottom-0 left-0 w-24 md:w-64 bg-gradient-to-r from-bg to-transparent z-10 pointer-events-none" />
      <div className="absolute top-0 bottom-0 right-0 w-24 md:w-64 bg-gradient-to-l from-bg to-transparent z-10 pointer-events-none" />

      {/* Row 1 (Forward) */}
      <div className="flex overflow-hidden mb-6 md:mb-8">
        <div className="animate-marquee flex gap-8 md:gap-16">
          {doubleRow1.map((item, idx) => (
            <div key={`r1-${idx}`} className="flex items-center gap-4 text-3xl md:text-6xl font-display font-bold uppercase tracking-tight text-text-main">
              <span>{item}</span>
              <span className="w-2.5 h-2.5 md:w-3.5 md:h-3.5 rounded-full bg-accent inline-block" />
            </div>
          ))}
        </div>
      </div>

      {/* Row 2 (Reverse) */}
      <div className="flex overflow-hidden">
        <div className="animate-marquee-reverse flex gap-8 md:gap-16">
          {doubleRow2.map((item, idx) => (
            <div key={`r2-${idx}`} className="flex items-center gap-4 text-3xl md:text-6xl font-display font-bold uppercase tracking-tight text-text-muted">
              <span>{item}</span>
              <span className="w-2.5 h-2.5 md:w-3.5 md:h-3.5 rounded-full bg-surface-light border border-accent/40 inline-block" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
