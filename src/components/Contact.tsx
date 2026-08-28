import { profile } from '../content'

export default function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 border-t border-line/60">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <p className="eyebrow text-xs text-violet-soft mb-4">Get in touch</p>
        <h2 className="font-display text-3xl sm:text-5xl font-medium text-chalk tracking-tight max-w-2xl">
          Have a project, or want to learn something? Let's talk.
        </h2>

        <a
          href={`mailto:${profile.email}`}
          className="inline-block mt-10 text-lg sm:text-xl text-amber-soft border-b border-amber/40 hover:border-amber transition-colors"
        >
          {profile.email}
        </a>

        <div className="mt-16 flex flex-wrap gap-x-8 gap-y-3">
          {profile.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="eyebrow text-xs text-fog hover:text-chalk transition-colors"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 md:px-10 mt-24 pt-8 border-t border-line/60 flex flex-col sm:flex-row justify-between gap-3 text-xs text-fog">
        <p>© {new Date().getFullYear()} {profile.name}. Built with React.</p>
        <p className="font-mono">Made in {profile.location}</p>
      </div>
    </section>
  )
}
