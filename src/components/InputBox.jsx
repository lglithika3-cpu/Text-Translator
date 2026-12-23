import { Copy, Volume2, X } from 'lucide-react'

export default function InputBox({ value, onChange, onClear, maxLength = 500 }) {
  const speak = () => {
    if (!value) return
    window.speechSynthesis?.cancel()
    window.speechSynthesis?.speak(new SpeechSynthesisUtterance(value))
  }

  const copy = async () => {
    if (!value) return
    await navigator.clipboard.writeText(value)
  }

  return (
    <div className="relative h-full">
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        maxLength={maxLength}
        placeholder="Enter text"
        className="h-full min-h-[290px] w-full resize-none border-0 bg-white px-7 pb-16 pt-7 text-lg leading-8 text-slate-800 outline-none placeholder:text-slate-400"
        aria-label="Text to translate"
      />
      <div className="absolute bottom-5 left-7 flex items-center gap-1">
        <button type="button" onClick={speak} aria-label="Listen" className="icon-button">
          <Volume2 size={18} />
        </button>
        <button type="button" onClick={copy} aria-label="Copy input" className="icon-button">
          <Copy size={17} />
        </button>
      </div>
      {value && (
        <button
          type="button"
          onClick={onClear}
          aria-label="Clear text"
          className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
        >
          <X size={18} />
        </button>
      )}
      <span className="absolute bottom-6 right-7 text-xs font-medium text-slate-400">
        {value.length} / {maxLength}
      </span>
    </div>
  )
}
