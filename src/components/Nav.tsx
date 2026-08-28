import { nav, profile } from '../content'

export default function Nav() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-line/60 bg-ink/70 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-6 md:px-10 h-16 flex items-center justify-between">
        <a
          href="#top"
          className="font-display font-semibold tracking-tight text-chalk hover:text-violet-soft transition-colors"
        >
          {profile.name.split(' ')[0]}
          <span className="text-amber">.</span>
        </a>
        <nav className="hidden md:flex items-center gap-8">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="eyebrow text-xs text-fog hover:text-chalk transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className="text-xs eyebrow px-4 py-2 rounded-full border border-line text-chalk hover:border-violet-soft hover:text-violet-soft transition-colors"
        >
          Say hello
        </a>
      </div>
    </header>
  )
}
