import { whatIDo } from '../content'

export default function WhatIDo() {
  return (
    <section className="py-24 md:py-32 border-t border-line/60">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <p className="eyebrow text-xs text-amber mb-4">What I do</p>
        <h2 className="font-display text-3xl sm:text-4xl font-medium text-chalk tracking-tight max-w-xl">
          Software, end to end.
        </h2>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-line/60 border border-line/60 rounded-2xl overflow-hidden">
          {whatIDo.map((item) => (
            <div key={item.title} className="bg-ink p-8 hover:bg-panel transition-colors">
              <h3 className="font-display text-lg text-chalk mb-3">{item.title}</h3>
              <p className="text-sm text-fog leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
