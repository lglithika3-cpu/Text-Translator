import { Languages, Moon } from 'lucide-react'

export default function Navbar() {
  return (
    <nav className="relative z-20 border-b border-white/80 bg-white/70 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-[1180px] items-center justify-between px-5 sm:px-8">
        <a href="/" className="flex items-center gap-3" aria-label="Google Translator home">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 via-fuchsia-500 to-pink-500 text-white shadow-lg shadow-fuchsia-200">
            <Languages size={21} strokeWidth={2.2} />
          </span>
          <span className="text-xl font-bold tracking-tight text-slate-900">Google Translator</span>
        </a>
        <button
          type="button"
          aria-label="Toggle theme"
          className="flex h-10 w-10 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
        >
          <Moon size={19} />
        </button>
      </div>
    </nav>
  )
}
