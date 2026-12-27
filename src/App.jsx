import Navbar from './components/Navbar'
import Translator from './components/Translator'
import Footer from './components/Footer'
import { useEffect, useState } from 'react'

function App() {
  const [providerHealth, setProviderHealth] = useState(null)
  const [darkMode, setDarkMode] = useState(() => {
    try {
      const savedTheme = localStorage.getItem('translator-theme')
      return savedTheme ? savedTheme === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches
    } catch {
      return window.matchMedia('(prefers-color-scheme: dark)').matches
    }
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
    try {
      localStorage.setItem('translator-theme', darkMode ? 'dark' : 'light')
    } catch {
      // Theme persistence is optional when storage is restricted.
    }
  }, [darkMode])

  useEffect(() => {
    fetch('/api/health')
      .then((response) => response.json())
      .then(setProviderHealth)
      .catch(() => setProviderHealth({ status: 'error' }))
  }, [])

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f7f5ff] text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <div className="pointer-events-none absolute -left-28 -top-28 h-80 w-80 rounded-full bg-fuchsia-300/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 top-36 h-96 w-96 rounded-full bg-cyan-300/30 blur-3xl" />
      <Navbar darkMode={darkMode} onToggleTheme={() => setDarkMode((current) => !current)} />
      <main className="relative z-10">
        {providerHealth?.configured === false && (
          <div
            role="alert"
            className="mx-auto mt-5 max-w-[1180px] rounded-xl border border-amber-200 bg-amber-50 px-5 py-3 text-sm font-medium text-amber-800"
          >
            {providerHealth?.demoMode
              ? 'Demo mode is active. Add a new RapidAPI key to .env to enable live translations.'
              : 'RapidAPI configuration is missing. Add your new key to .env, then restart the server.'}
          </div>
        )}
        <Translator />
      </main>
      <Footer />
    </div>
  )
}

export default App
