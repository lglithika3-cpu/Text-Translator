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
    const apiResponse = await fetch(mcpUrl, {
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
    })

    const data = await apiResponse.json()

    if (!apiResponse.ok) {
      return response.status(apiResponse.status).json({
        error: data.error?.message || data.message || 'RapidAPI translation request failed.',
      })
    }

    if (data?.error) {
      return response.status(502).json({
        error: data.error.message || 'RapidAPI MCP translation failed.',
      })
    }

    const contentItems = data?.result?.content
    let translatedText = ''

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
          const status = /quota|limit|exceeded/i.test(candidate.message) ? 429 : 502
          return response.status(status).json({ error: candidate.message })
        }

        translatedText =
          candidate.translatedText ||
          candidate.translation ||
          candidate.text ||
          candidate.data?.translations?.[0]?.translatedText ||
          candidate.data?.translatedText ||
          candidate.responseData?.translatedText ||
          ''
      } else if (typeof candidate === 'string') {
        translatedText = candidate
      }

      if (translatedText) break
    }

    if (!translatedText) {
      return response.status(502).json({ error: 'No translated text was returned.' })
    }

    return response.json({ translatedText })
  } catch (error) {
    console.error('Translation API error:', error)
    return response.status(502).json({ error: 'Unable to reach the translation service.' })
  }
})

app.listen(port, () => {
  console.log(`Text translator server running at http://localhost:${port}`)
})
