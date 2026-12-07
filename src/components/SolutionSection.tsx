const PILLARS = [
  {
    num: "01",
    title: "La carte en direct",
    desc: "Échantillons, pop-ups, dégustations, musées gratuits : tout s'affiche près de toi, avec l'heure de fin.",
  },
  {
    num: "02",
    title: "Je le demande, en un clic",
    desc: "Tu réserves ton échantillon dans l'app : c'est la demande explicite exigée par la loi.",
  },
  {
    num: "03",
    title: "Un profil qui te ressemble",
    desc: "Type de peau, goûts, quartier : tu ne vois que ce qui t'intéresse vraiment.",
  },
];

export function SolutionSection() {
  return (
    <section
      id="solution"
      className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6"
    >
      <div className="rounded-[28px] bg-white p-6 sm:p-10 app-card-shadow">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-magenta">
            03 · LA SOLUTION
          </p>
          <div className="mt-2 flex flex-wrap items-baseline gap-3">
            <span className="font-brand text-4xl font-bold text-cobalt">
              Freebies
            </span>
            <h2 className="text-xl font-semibold text-ink sm:text-2xl">
              La carte de tout ce qui est gratuit autour de toi, en ce moment.
            </h2>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.num}
              className="rounded-2xl bg-canvas/80 p-5 transition hover:bg-blush/50"
            >
              <span className="font-mono text-lg font-bold text-pink-bright">
                {pillar.num}
              </span>
              <h3 className="mt-2 text-base font-bold text-ink">
                {pillar.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
