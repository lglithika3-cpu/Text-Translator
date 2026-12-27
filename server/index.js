import 'dotenv/config'
import cors from 'cors'
import express from 'express'

const app = express()
const port = Number(process.env.PORT || 3001)

app.use(cors())
app.use(express.json())

app.get('/api/health', (_request, response) => {
  response.json({
    status: 'ok',
    provider: 'RapidAPI - Google Translator',
    configured: Boolean(process.env.RAPIDAPI_KEY),
    demoMode: process.env.DEMO_MODE === 'true' && !process.env.RAPIDAPI_KEY,
    host: process.env.RAPIDAPI_HOST || 'google-translator9.p.rapidapi.com',
  })
})

const sampleTranslations = {
  ta: {
    Hello: 'வணக்கம்',
    'Hello world': 'வணக்கம் உலகம்',
    'Good morning': 'காலை வணக்கம்',
  },
  es: {
    Hello: 'Hola',
    'Hello world': 'Hola mundo',
    'Good morning': 'Buenos días',
  },
  fr: {
    Hello: 'Bonjour',
    'Hello world': 'Bonjour le monde',
    'Good morning': 'Bonjour',
  },
  hi: {
    Hello: 'नमस्ते',
    'Hello world': 'नमस्ते दुनिया',
    'Good morning': 'सुप्रभात',
  },
}

app.post('/api/translate', async (request, response) => {
  const {
    text,
    source = 'en',
    target,
    targetLanguage,
  } = request.body
  const destination = targetLanguage || target

  if (!text || typeof text !== 'string') {
    return response.status(400).json({ error: 'Text is required.' })
  }

  const normalizedText = text.trim()

  if (!normalizedText) {
    return response.status(400).json({ error: 'Text is required.' })
  }

  if (normalizedText.length > 500) {
    return response.status(400).json({ error: 'Text must be 500 characters or fewer.' })
  }

  if (!/^[a-zA-Z-]{2,10}$/.test(destination || '')) {
    return response.status(400).json({ error: 'A valid target language is required.' })
  }

  if (source !== 'auto' && !/^[a-zA-Z-]{2,10}$/.test(source)) {
    return response.status(400).json({ error: 'A valid source language is required.' })
  }

  const apiKey = process.env.RAPIDAPI_KEY
  const apiHost = process.env.RAPIDAPI_HOST || 'google-translator9.p.rapidapi.com'
  const mcpUrl = process.env.RAPIDAPI_MCP_URL || 'https://mcp.rapidapi.com'

  if (!apiKey) {
    if (process.env.DEMO_MODE === 'true') {
      const languageSamples = sampleTranslations[destination] || {}
      const translatedText =
        languageSamples[normalizedText] ||
        `[Demo translation] ${normalizedText}`

      return response.json({
        translatedText,
        demoMode: true,
      })
    }

    return response.status(503).json({
      error: 'RapidAPI key missing. Add RAPIDAPI_KEY to your .env file.',
    })
  }

  try {
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 12000)
    let apiResponse

    try {
      apiResponse = await fetch(mcpUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json, text/event-stream',
          'x-api-key': apiKey,
          'x-api-host': apiHost,
        },
        body: JSON.stringify({
          jsonrpc: '2.0',
          id: 1,
          method: 'tools/call',
          params: {
            name: 'Translates',
            arguments: {
              q: normalizedText,
              source: source === 'auto' ? 'auto' : source,
              target: destination,
              format: 'text',
            },
          },
        }),
        signal: controller.signal,
      })
    } finally {
      clearTimeout(timeoutId)
    }

    const data = await apiResponse.json().catch(() => ({}))
    const getProviderMessage = () =>
      data.error?.message || data.message || data.error || 'RapidAPI translation request failed.'
    const isQuotaFailure = (message) =>
      /quota|monthly|requests exhausted|limit exceeded|too many requests|rate limit|429/i.test(String(message))

    if (!apiResponse.ok) {
      const providerMessage = getProviderMessage()
      if (isQuotaFailure(providerMessage) || apiResponse.status === 429) {
        return response.status(429).json({
          code: 'QUOTA_EXHAUSTED',
          error: 'Your free RapidAPI quota has been exhausted or the request limit was reached. Please try again later or upgrade the API plan.',
        })
      }
      return response.status(apiResponse.status).json({ error: String(providerMessage) })
    }

    if (data?.error) {
      const providerMessage = data.error.message || data.error || 'RapidAPI MCP translation failed.'
      if (isQuotaFailure(providerMessage)) {
        return response.status(429).json({
          code: 'QUOTA_EXHAUSTED',
          error: 'Your free RapidAPI quota has been exhausted or the request limit was reached. Please try again later or upgrade the API plan.',
        })
      }
      return response.status(502).json({ error: providerMessage })
    }

    const contentItems = data?.result?.content
    let translatedText = ''
    let detectedLanguage = ''

    for (const item of Array.isArray(contentItems) ? contentItems : []) {
      if (typeof item?.text !== 'string') continue

      let candidate = item.text
      for (let attempt = 0; attempt < 2 && typeof candidate === 'string'; attempt += 1) {
        try {
          candidate = JSON.parse(candidate)
        } catch {
          break
        }
      }

      if (candidate && typeof candidate === 'object') {
        if (candidate.message) {
          if (/quota|monthly|requests exhausted|limit exceeded|too many requests|rate limit|429/i.test(String(candidate.message))) {
            return response.status(429).json({
              code: 'QUOTA_EXHAUSTED',
              error: 'Your free RapidAPI quota has been exhausted or the request limit was reached. Please try again later or upgrade the API plan.',
            })
          }
          return response.status(502).json({ error: candidate.message })
        }

        translatedText =
          candidate.translatedText ||
          candidate.translation ||
          candidate.text ||
          candidate.data?.translations?.[0]?.translatedText ||
          candidate.data?.translatedText ||
          candidate.responseData?.translatedText ||
          ''
        detectedLanguage =
          candidate.detectedLanguage ||
          candidate.detectedSourceLanguage ||
          candidate.sourceLanguage ||
          candidate.src ||
          candidate.data?.detectedLanguage ||
          candidate.data?.detectedSourceLanguage ||
          candidate.data?.sourceLanguage ||
          candidate.data?.src ||
          ''
      } else if (typeof candidate === 'string') {
        translatedText = candidate
      }

      if (translatedText) break
    }

    if (!translatedText) {
      return response.status(502).json({ error: 'No translated text was returned.' })
    }

    return response.json({ translatedText, detectedLanguage: detectedLanguage || undefined })
  } catch (error) {
    console.error('Translation API error:', error)
    if (error.name === 'AbortError') {
      return response.status(504).json({
        code: 'UPSTREAM_TIMEOUT',
        error: 'The translation service took too long to respond. Please try again.',
      })
    }
    return response.status(502).json({ error: 'Unable to reach the translation service.' })
  }
})

app.listen(port, () => {
  console.log(`Text translator server running at http://localhost:${port}`)
})
