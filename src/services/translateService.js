
export async function translateText({ text, source = 'en', target }) {
  const response = await fetch('/api/translate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      text,
      source,
      target,
      targetLanguage: target,
    }),
  })

  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new Error(data.error || 'Translation failed. Please try again.')
  }

  return data.translatedText
}

export default translateText
