import { profile } from '../content'

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28 bg-skyline-glow"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10 grid md:grid-cols-[1.15fr_0.85fr] gap-12 items-center">
        <div className="fade-up">
          <p className="eyebrow text-xs text-amber mb-5">
            {profile.role} — {profile.location}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05] font-medium tracking-tight text-chalk">
            I turn ideas into
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-soft to-violet-soft">
              software people use.
            </span>
          </h1>
          <p className="mt-6 max-w-lg text-fog text-base sm:text-lg leading-relaxed">
            {profile.tagline}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#work"
              className="px-6 py-3 rounded-full bg-chalk text-ink text-sm font-medium hover:bg-violet-soft transition-colors"
            >
              See the work
            </a>
            <a
              href="#contact"
              className="px-6 py-3 rounded-full border border-line text-sm text-chalk hover:border-amber hover:text-amber transition-colors"
            >
              Get in touch
            </a>
          </div>
        </div>

        <div className="relative fade-up" style={{ animationDelay: '0.15s' }}>
          <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-violet/20 via-transparent to-amber/10 blur-2xl" />
          <div className="relative rounded-[1.75rem] overflow-hidden border border-line/80">
            <img
              src={profile.photo}
              alt={profile.name}
              className="w-full h-[420px] sm:h-[480px] object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  )
}
