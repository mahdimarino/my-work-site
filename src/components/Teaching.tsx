import { contentStats, contentTopics } from '../content'

export default function Teaching() {
  return (
    <section id="teaching" className="py-24 md:py-32 border-t border-line/60 bg-panel/30">
      <div className="mx-auto max-w-6xl px-6 md:px-10 grid md:grid-cols-[0.9fr_1.1fr] gap-14">
        <div>
          <p className="eyebrow text-xs text-amber mb-4">Beyond the code</p>
          <h2 className="font-display text-3xl sm:text-4xl font-medium text-chalk tracking-tight">
            I teach what I build.
          </h2>
          <p className="mt-5 text-fog leading-relaxed max-w-md">
            I make short, direct videos that explain programming — languages, tools, freelancing,
            career skills — in Algerian Darija, so more people can actually get in the door.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-6 max-w-sm">
            {contentStats.map((s) => (
              <div key={s.label}>
                <p className="font-display text-2xl sm:text-3xl text-chalk">{s.value}</p>
                <p className="text-xs text-fog mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="eyebrow text-[11px] text-fog mb-5">Recent topics</p>
          <ul className="space-y-px">
            {contentTopics.map((t) => (
              <li
                key={t}
                className="border-t border-line/60 last:border-b py-5 flex items-start gap-4"
              >
                <span className="text-violet-soft mt-0.5">▸</span>
                <span className="text-sm sm:text-base text-chalk/90 leading-relaxed">{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
