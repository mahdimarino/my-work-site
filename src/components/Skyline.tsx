import { skyline } from '../content'
import { useInView } from '../hooks/useInView'

const groupColor: Record<string, string> = {
  lang: 'from-violet to-violet-soft',
  frontend: 'from-amber to-amber-soft',
  backend: 'from-violet to-amber-soft',
  data: 'from-amber-soft to-violet-soft',
}

const groupLabel: Record<string, string> = {
  lang: 'Languages',
  frontend: 'Frontend',
  backend: 'Backend',
  data: 'Data & Infra',
}

export default function Skyline() {
  const { ref, inView } = useInView<HTMLDivElement>(0.15)

  const groups = ['lang', 'frontend', 'backend', 'data']

  return (
    <section id="skills" className="py-24 md:py-32 border-t border-line/60">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="max-w-xl fade-up">
          <p className="eyebrow text-xs text-violet-soft mb-4">Skills, laid out like a skyline</p>
          <h2 className="font-display text-3xl sm:text-4xl font-medium text-chalk tracking-tight">
            Everything I build with, all in one skyline.
          </h2>
          <p className="mt-4 text-fog leading-relaxed">
            Same city, different night — each bar is a tool, its height is how much I lean on it
            day to day.
          </p>
        </div>

        <div ref={ref} className="mt-16">
          {groups.map((g) => (
            <div key={g} className="mb-10 last:mb-0">
              <p className="eyebrow text-[11px] text-fog mb-4">{groupLabel[g]}</p>
              <div className="flex items-end gap-3 sm:gap-4 h-40 border-b border-line/60 pb-0">
                {skyline
                  .filter((s) => s.group === g)
                  .map((s, i) => (
                    <div
                      key={s.name}
                      className="group relative flex-1 min-w-[28px] flex flex-col items-center justify-end h-full"
                    >
                      <span className="mb-2 text-[10px] sm:text-xs text-fog group-hover:text-chalk transition-colors whitespace-nowrap opacity-0 sm:opacity-100 group-hover:opacity-100 -rotate-0">
                        {s.h}
                      </span>
                      <div
                        className={`w-full rounded-t-sm bg-gradient-to-t ${groupColor[g]} origin-bottom shadow-[0_0_18px_rgba(124,108,240,0.15)]`}
                        style={{
                          height: inView ? `${s.h}%` : '0%',
                          transition: `height 0.9s cubic-bezier(0.16,1,0.3,1) ${i * 60}ms`,
                        }}
                      />
                    </div>
                  ))}
              </div>
              <div className="flex gap-3 sm:gap-4 mt-3">
                {skyline
                  .filter((s) => s.group === g)
                  .map((s) => (
                    <span
                      key={s.name}
                      className="flex-1 min-w-[28px] text-center text-[10px] sm:text-xs text-fog font-mono truncate"
                    >
                      {s.name}
                    </span>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
