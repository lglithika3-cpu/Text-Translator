import { Copy, Volume2 } from 'lucide-react'

export default function OutputBox({ value, language }) {
  const speak = () => {
    if (!value) return
    const utterance = new SpeechSynthesisUtterance(value)
    utterance.lang = language
    window.speechSynthesis?.cancel()
    window.speechSynthesis?.speak(utterance)
  }

  const copy = async () => {
    if (!value) return
    await navigator.clipboard.writeText(value)
  }

  return (
    <div className="relative h-full bg-violet-50/45">
      <textarea
        value={value}
        readOnly
        placeholder="Translation"
        className="h-full min-h-[290px] w-full resize-none border-0 bg-transparent px-7 pb-16 pt-7 text-lg leading-8 text-slate-800 outline-none placeholder:text-slate-400"
        aria-label="Translated text"
      />
      {value && (
        <div className="absolute bottom-5 left-7 flex items-center gap-1">
          <button type="button" onClick={speak} aria-label="Listen to translation" className="icon-button">
            <Volume2 size={18} />
          </button>
          <button type="button" onClick={copy} aria-label="Copy translation" className="icon-button">
            <Copy size={17} />
          </button>
        </div>
      )}
    </div>
  )
}
