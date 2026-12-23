import { useState } from 'react'
import { ArrowLeftRight, LoaderCircle } from 'lucide-react'
import LanguageSelector from './LanguageSelector'
import InputBox from './InputBox'
import OutputBox from './OutputBox'
import { languages } from '../data/languages'
import { translateText } from '../services/translateService'

const targetLanguages = languages.filter((language) => language.code !== 'auto')

export default function Translator() {
  const [text, setText] = useState('')
  const [translatedText, setTranslatedText] = useState('')
  const [source, setSource] = useState('en')
  const [target, setTarget] = useState('es')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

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
      setTranslatedText(result)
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

  return (
    <section className="mx-auto max-w-[1180px] px-5 py-14 sm:px-8 sm:py-16">
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
          Text Translator
        </h1>
        <p className="mx-auto mt-3 w-fit rounded-full bg-white/70 px-4 py-1 text-base font-medium text-violet-600 ring-1 ring-violet-100">
          Translate text quickly and accurately
        </p>
      </div>

      <div className="overflow-hidden rounded-[28px] border border-violet-100 bg-white shadow-[0_24px_70px_-28px_rgba(124,58,237,0.38)]">
        <div className="grid h-[78px] grid-cols-[1fr_auto_1fr] items-center border-b-2 border-violet-100 bg-violet-50/80 px-5 sm:px-7">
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
            className="mx-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-violet-500 shadow-sm ring-1 ring-violet-100 transition hover:-rotate-12 hover:text-fuchsia-600 disabled:cursor-not-allowed disabled:opacity-40"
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
          <div className="min-h-[290px] border-b border-violet-100 bg-white md:border-b-0 md:border-r-2">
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
            <OutputBox value={translatedText} language={target} />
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
    </section>
  )
}
