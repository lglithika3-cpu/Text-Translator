import { ChevronDown, Search } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

export default function LanguageSelector({ value, onChange, languages, id, compact = false }) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const containerRef = useRef(null)
  const selected = languages.find((language) => language.code === value)

  useEffect(() => {
    const closeOnOutsideClick = (event) => {
      if (!containerRef.current?.contains(event.target)) setOpen(false)
    }
    document.addEventListener('mousedown', closeOnOutsideClick)
    return () => document.removeEventListener('mousedown', closeOnOutsideClick)
  }, [])

  useEffect(() => {
    if (!open) return
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [open])

  const filteredLanguages = languages.filter((language) =>
    language.name.toLowerCase().includes(query.trim().toLowerCase()),
  )

  return (
    <div ref={containerRef} className="relative min-w-0">
      <button
        type="button"
        id={id}
        onClick={() => setOpen((current) => !current)}
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown') {
            event.preventDefault()
            setOpen(true)
          }
        }}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? `${id}-options` : undefined}
        aria-label={`Choose ${id === 'source-language' ? 'source' : 'target'} language, ${selected?.name || 'none selected'}`}
        className={`flex w-full items-center justify-between gap-2 rounded-xl border border-transparent bg-white px-3 text-left font-bold text-slate-700 outline-none ring-1 ring-violet-100 transition hover:border-violet-200 focus:ring-2 focus:ring-violet-500 ${
          compact ? 'h-11 text-sm' : 'h-12 text-base sm:text-lg'
        }`}
      >
        <span className="truncate">{selected?.name || 'Select language'}</span>
        <ChevronDown size={17} className={`shrink-0 transition ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="absolute z-50 mt-2 w-[260px] max-w-[calc(100vw-48px)] overflow-hidden rounded-2xl border border-violet-100 bg-white p-2 shadow-2xl">
          <label className="flex h-10 items-center gap-2 rounded-xl bg-slate-50 px-3 text-slate-400">
            <Search size={16} />
            <input
              autoFocus
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search language"
              className="min-w-0 flex-1 border-0 bg-transparent text-sm text-slate-700 outline-none"
            />
          </label>
          <div id={`${id}-options`} role="listbox" aria-label="Languages" className="mt-1 max-h-64 overflow-y-auto">
            {filteredLanguages.map((language) => (
              <button
                type="button"
                role="option"
                aria-selected={language.code === value}
                key={language.code}
                onClick={() => {
                  onChange(language.code)
                  setOpen(false)
                  setQuery('')
                }}
                className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition ${
                  language.code === value
                    ? 'bg-violet-50 text-violet-700'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                {language.name}
              </button>
            ))}
            {filteredLanguages.length === 0 && (
              <p className="px-3 py-5 text-center text-sm text-slate-400">No languages found</p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
