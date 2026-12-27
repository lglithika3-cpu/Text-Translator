import { useEffect, useMemo, useState } from 'react'
import { ArrowLeftRight, Clock3, LoaderCircle, Star, Trash2 } from 'lucide-react'
import LanguageSelector from './LanguageSelector'
import InputBox from './InputBox'
import OutputBox from './OutputBox'
import { languages } from '../data/languages'
import { translateText } from '../services/translateService'

const targetLanguages = languages.filter((language) => language.code !== 'auto')

function readStoredArray(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || '[]')
    return Array.isArray(value) ? value : []
  } catch {
    return []
  }
}

export default function Translator() {
  const [text, setText] = useState('')
  const [translatedText, setTranslatedText] = useState('')
  const [source, setSource] = useState('en')
  const [target, setTarget] = useState('es')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [activePanel, setActivePanel] = useState('history')
  const [history, setHistory] = useState(() => readStoredArray('translator-history'))
  const [favorites, setFavorites] = useState(() => readStoredArray('translator-favorites'))

  useEffect(() => {
    try {
      localStorage.setItem('translator-history', JSON.stringify(history))
    } catch {
      // Storage can be unavailable in private or restricted browser contexts.
    }
  }, [history])

  useEffect(() => {
    try {
      localStorage.setItem('translator-favorites', JSON.stringify(favorites))
    } catch {
      // Storage can be unavailable in private or restricted browser contexts.
    }
  }, [favorites])

  const targetLanguageName = useMemo(
    () => languages.find((language) => language.code === target)?.name || target,
    [target],
  )

  const saveHistory = (sourceText, translatedText) => {
    const entry = {
      id: `${Date.now()}-${Math.random()}`,
      sourceText,
      translatedText,
      sourceLanguage: source,
      targetLanguage: target,
      targetLanguageName,
      createdAt: new Date().toISOString(),
    }
    setHistory((current) => [entry, ...current.filter((item) => item.sourceText !== sourceText || item.translatedText !== translatedText)].slice(0, 20))
  }

  const toggleFavorite = (entry) => {
    setFavorites((current) => {
      const exists = current.some((item) => item.sourceText === entry.sourceText && item.translatedText === entry.translatedText)
      return exists
        ? current.filter((item) => !(item.sourceText === entry.sourceText && item.translatedText === entry.translatedText))
        : [{ ...entry, id: `${Date.now()}-${Math.random()}`, createdAt: new Date().toISOString() }, ...current].slice(0, 50)
    })
  }

  const isFavorite = useMemo(
    () => favorites.some((item) => item.sourceText === text && item.translatedText === translatedText),
    [favorites, text, translatedText],
  )

  const handleTranslate = async () => {
    if (!text.trim()) {
      setError('Enter text to translate.')
      return
    }
    if (text.trim().length > 500) {
      setError('Text must be 500 characters or fewer.')
      return
    }

    setLoading(true)
    setError('')
    try {
      const result = await translateText({ text: text.trim(), source, target })
      setTranslatedText(result.translatedText)
      if (result.detectedLanguage && source === 'auto') setSource(result.detectedLanguage)
      saveHistory(text.trim(), result.translatedText)
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setLoading(false)
    }
  }

  const swapLanguages = () => {
    if (source === 'auto') {
      setError('Select a source language before swapping.')
      return
    }
    setSource(target)
    setTarget(source)
    setText(translatedText)
    setTranslatedText(text)
  }

  const restoreEntry = (entry) => {
    setText(entry.sourceText)
    setTranslatedText(entry.translatedText)
    if (entry.sourceLanguage && entry.sourceLanguage !== 'auto') setSource(entry.sourceLanguage)
    setTarget(entry.targetLanguage)
  }

  const clearHistory = () => setHistory([])
  const clearFavorites = () => setFavorites([])
  const savedItems = activePanel === 'history' ? history : favorites

  return (
    <section className="mx-auto max-w-[1180px] px-5 py-10 sm:px-8 sm:py-14">
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-black tracking-tight text-slate-950 sm:text-5xl dark:text-white">
          Text Translator
        </h1>
        <p className="mx-auto mt-3 w-fit rounded-full bg-white/70 px-4 py-1 text-base font-medium text-violet-600 ring-1 ring-violet-100 dark:bg-slate-900 dark:ring-slate-800">
          Translate text quickly and accurately
        </p>
      </div>

      <div className="overflow-visible rounded-[28px] border border-violet-100 bg-white shadow-[0_24px_70px_-28px_rgba(124,58,237,0.38)] dark:border-slate-800 dark:bg-slate-900">
        <div className="grid min-h-[92px] grid-cols-1 items-center gap-3 border-b-2 border-violet-100 bg-violet-50/80 px-5 py-4 sm:grid-cols-[1fr_auto_1fr] sm:px-7 dark:border-slate-800 dark:bg-slate-900/80">
          <LanguageSelector
            id="source-language"
            value={source}
            onChange={(value) => {
              setSource(value)
              setError('')
            }}
            languages={languages}
          />
          <button
            type="button"
            onClick={swapLanguages}
            disabled={source === 'auto'}
            aria-label="Swap languages"
            className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-white text-violet-500 shadow-sm ring-1 ring-violet-100 transition hover:-rotate-12 hover:text-fuchsia-600 disabled:cursor-not-allowed disabled:opacity-40 sm:mx-3 dark:bg-slate-800 dark:ring-slate-700"
          >
            <ArrowLeftRight size={18} />
          </button>
          <div className="flex justify-end">
            <LanguageSelector
              id="target-language"
              value={target}
              onChange={setTarget}
              languages={targetLanguages}
            />
          </div>
        </div>

        <div
          className="grid md:grid-cols-2"
          onKeyDown={(event) => {
            if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
              event.preventDefault()
              handleTranslate()
            }
          }}
        >
          <div className="min-h-[290px] border-b border-violet-100 bg-white md:border-b-0 md:border-r-2 dark:border-slate-800 dark:bg-slate-900">
            <InputBox
              value={text}
              onChange={(value) => {
                setText(value)
                setError('')
              }}
              onClear={() => {
                setText('')
                setTranslatedText('')
                setError('')
              }}
            />
          </div>
          <div className="min-h-[290px]">
            <OutputBox
              value={translatedText}
              language={target}
              sourceText={text}
              sourceLanguage={source}
              targetLanguageName={targetLanguageName}
              onFavorite={toggleFavorite}
              favorite={isFavorite}
            />
          </div>
        </div>
      </div>

      {error && (
        <p className="mt-4 text-center text-sm font-medium text-red-600" role="alert">
          {error}
        </p>
      )}

      <div className="mt-7 flex justify-center">
        <button
          type="button"
          onClick={handleTranslate}
          disabled={loading || !text.trim()}
          className="flex h-13 min-w-44 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 via-fuchsia-500 to-pink-500 px-7 text-sm font-bold text-white shadow-xl shadow-fuchsia-200/70 transition hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-fuchsia-300/60 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:shadow-none"
        >
          {loading && <LoaderCircle size={17} className="animate-spin" />}
          {loading ? 'Translating...' : 'Translate'}
        </button>
      </div>

      <div className="mt-10 overflow-hidden rounded-[24px] border border-violet-100 bg-white shadow-[0_16px_50px_-30px_rgba(124,58,237,0.35)] dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between border-b border-violet-100 px-5 py-3 dark:border-slate-800">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setActivePanel('history')}
              className={`flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-bold transition ${
                activePanel === 'history' ? 'bg-violet-50 text-violet-700 dark:bg-slate-800 dark:text-violet-300' : 'text-slate-500'
              }`}
            >
              <Clock3 size={16} /> History
            </button>
            <button
              type="button"
              onClick={() => setActivePanel('favorites')}
              className={`flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-bold transition ${
                activePanel === 'favorites' ? 'bg-violet-50 text-violet-700 dark:bg-slate-800 dark:text-violet-300' : 'text-slate-500'
              }`}
            >
              <Star size={16} /> Favorites
            </button>
          </div>
          {savedItems.length > 0 && (
            <button
              type="button"
              onClick={activePanel === 'history' ? clearHistory : clearFavorites}
              className="icon-button"
              aria-label={`Clear ${activePanel}`}
              title={`Clear ${activePanel}`}
            >
              <Trash2 size={16} />
            </button>
          )}
        </div>

        {savedItems.length === 0 ? (
          <p className="px-5 py-8 text-center text-sm text-slate-400">
            {activePanel === 'history' ? 'Your recent translations will appear here.' : 'Saved favorite translations will appear here.'}
          </p>
        ) : (
          <div className="divide-y divide-violet-50 dark:divide-slate-800">
            {savedItems.map((item) => (
              <button
                type="button"
                key={item.id}
                onClick={() => restoreEntry(item)}
                className="grid w-full grid-cols-1 gap-2 px-5 py-4 text-left transition hover:bg-violet-50/60 sm:grid-cols-[1fr_auto_1fr] sm:items-center dark:hover:bg-slate-800/60"
              >
                <span className="truncate text-sm text-slate-700 dark:text-slate-200">{item.sourceText}</span>
                <span className="hidden text-slate-300 sm:block">→</span>
                <span className="truncate text-sm font-semibold text-violet-600">{item.translatedText}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
