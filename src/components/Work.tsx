import { projects } from '../content'

export default function Work() {
  return (
    <section id="work" className="py-24 md:py-32 border-t border-line/60">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <p className="eyebrow text-xs text-violet-soft mb-4">Selected work</p>
        <h2 className="font-display text-3xl sm:text-4xl font-medium text-chalk tracking-tight max-w-xl">
          A few things I've built.
        </h2>

        <div className="mt-14 space-y-px">
          {projects.map((p, i) => (
            <a
              key={p.name}
              href={p.href}
              className="group block border-t border-line/60 last:border-b py-10 hover:bg-panel/50 transition-colors -mx-6 px-6 md:-mx-10 md:px-10"
            >
              <div className="grid md:grid-cols-[auto_1fr_auto] gap-4 md:gap-10 items-baseline">
                <span className="font-mono text-xs text-fog">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="font-display text-xl sm:text-2xl text-chalk group-hover:text-amber-soft transition-colors">
                    {p.name}
                  </h3>
                  <p className="eyebrow text-[11px] text-violet-soft mt-2">{p.tag}</p>
                  <p className="mt-3 text-sm text-fog leading-relaxed max-w-2xl">{p.desc}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.tech.map((t) => (
                      <span
                        key={t}
                        className="font-mono text-[11px] text-fog border border-line rounded-full px-3 py-1"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <span className="hidden md:block text-fog group-hover:text-chalk group-hover:translate-x-1 transition-all">
                  →
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
