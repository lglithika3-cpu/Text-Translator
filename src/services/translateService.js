
export async function translateText({ text, source = 'en', target }) {
  let lastError

  for (let attempt = 0; attempt < 2; attempt += 1) {
    const controller = new AbortController()
    const timeoutId = window.setTimeout(() => controller.abort(), 15000)

    try {
      const response = await fetch('/api/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, source, target, targetLanguage: target }),
        signal: controller.signal,
      })
      const data = await response.json().catch(() => ({}))

      if (!response.ok) {
        lastError = new Error(data.error || 'Translation failed. Please try again.')
        lastError.code = data.code
        if (response.status >= 500 && response.status !== 503) continue
        throw lastError
      }

      return {
        translatedText: data.translatedText,
        detectedLanguage: data.detectedLanguage,
      }
    } catch (requestError) {
      lastError = requestError.name === 'AbortError'
        ? new Error('The request timed out. Please try again.')
        : requestError
    } finally {
      window.clearTimeout(timeoutId)
    }
  }

  throw lastError || new Error('Translation failed. Please try again.')
}

export default translateText
