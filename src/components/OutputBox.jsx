import { Copy, Download, Star, Volume2 } from 'lucide-react'
import { useState } from 'react'

export default function OutputBox({ value, language, sourceText, sourceLanguage, targetLanguageName, onFavorite, favorite }) {
  const [copied, setCopied] = useState(false)

  const speak = () => {
    if (!value) return
    const utterance = new SpeechSynthesisUtterance(value)
    utterance.lang = language
    if (!window.speechSynthesis) return
    window.speechSynthesis.cancel()
    window.speechSynthesis.speak(utterance)
  }

  const copy = async () => {
    if (!value) return
    await navigator.clipboard?.writeText(value)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1400)
  }

  const download = () => {
    if (!value) return
    const blob = new Blob([value], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = `translation-${language}.txt`
    document.body.appendChild(anchor)
    anchor.click()
    anchor.remove()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="relative h-full bg-violet-50/45">
      <textarea
        value={value}
        readOnly
        placeholder="Translation"
        className="h-full min-h-[290px] w-full resize-none border-0 bg-transparent px-7 pb-16 pt-7 text-lg leading-8 text-slate-800 outline-none placeholder:text-slate-400 dark:text-slate-100"
        aria-label="Translated text"
      />
      {value && (
        <div className="absolute bottom-5 left-7 flex items-center gap-1">
          <button type="button" onClick={speak} aria-label="Listen to translation" className="icon-button">
            <Volume2 size={18} />
          </button>
          <button type="button" onClick={copy} aria-label="Copy translation" className="icon-button">
            {copied ? <span className="text-[10px] font-bold">Done</span> : <Copy size={17} />}
          </button>
          <button type="button" onClick={download} aria-label="Download translation" className="icon-button">
            <Download size={17} />
          </button>
          <button
            type="button"
            onClick={() => onFavorite({ sourceText, translatedText: value, sourceLanguage, targetLanguage: language, targetLanguageName })}
            aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
            className={`icon-button ${favorite ? 'text-amber-500' : ''}`}
          >
            <Star size={17} fill={favorite ? 'currentColor' : 'none'} />
          </button>
        </div>
      )}
    </div>
  )
}
