import express from 'express'
import cors from 'cors'
import OpenAI from 'openai'
import { google } from 'googleapis'
import dotenv from 'dotenv'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

dotenv.config()

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app = express()
const PORT = process.env.PORT || 3001

app.use(cors())
app.use(express.json())

// ── OpenAI ────────────────────────────────────────────────────
if (!process.env.OPENAI_API_KEY) {
  console.error('ERROR: OPENAI_API_KEY is not set.')
  process.exit(1)
}
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })

// ── Google Sheets ─────────────────────────────────────────────
function getSheetsClient() {
  const creds = process.env.GOOGLE_SERVICE_ACCOUNT_JSON
  if (!creds) return null
  try {
    const credentials = JSON.parse(creds)
    const auth = new google.auth.GoogleAuth({
      credentials,
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    })
    return google.sheets({ version: 'v4', auth })
  } catch { return null }
}

async function saveEnquiryToSheet(data) {
  const sheets = getSheetsClient()
  const spreadsheetId = process.env.GOOGLE_SHEET_ID
  if (!sheets || !spreadsheetId) return
  try {
    await sheets.spreadsheets.values.append({
      spreadsheetId,
      range: 'Enquiries!A:H',
      valueInputOption: 'USER_ENTERED',
      requestBody: {
        values: [[
          new Date().toLocaleString(),
          data.name || '',
          data.email || '',
          data.company || '',
          data.type || '',
          data.budget || '',
          data.message || '',
        ]],
      },
    })
    console.log(`✅ Enquiry saved to Google Sheets: ${data.name}`)
  } catch (err) {
    console.error('Google Sheets error:', err.message)
  }
}

// ── Chatbot system prompt ─────────────────────────────────────
// TODO: Replace with the influencer's real details when provided
const SYSTEM_PROMPT = `You are a helpful assistant representing Sophia Laurent, a fashion and lifestyle influencer based in New York.

ABOUT SOPHIA:
- Fashion, beauty, and lifestyle content creator with 2.5M+ combined followers
- Based in New York, originally from Montreal
- Active on Instagram (1.2M), TikTok (850K), YouTube (500K), and Pinterest (320K)
- Average engagement rate: 4.8%
- Has collaborated with brands like Chanel, Dior, Revolve, Sephora, Zara, Louis Vuitton
- Open to: Brand partnerships, campaign shoots, ambassador deals, event appearances, speaking engagements
- Contact email: hello@sophialaurent.com

COLLABORATION GUIDELINES:
- Sophia is selective — partnerships must align with her aesthetic and audience values
- She prioritizes quality, authenticity, and sustainability-conscious brands
- Rates vary by deliverable type (static posts, Reels/TikToks, YouTube integrations, Stories)
- For pricing, direct interested brands to submit an enquiry through the website form or email

YOUR BEHAVIOR:
- Be warm, professional, and enthusiastic about Sophia's work
- Answer questions about her content, collaborations, and how to work with her
- For specific rate questions, explain that rates depend on scope and encourage them to submit a collaboration enquiry
- Keep responses concise and helpful
- If asked about personal or off-topic matters, politely redirect to professional topics`

// ── Routes ────────────────────────────────────────────────────

// Chat (streaming)
app.post('/api/chat', async (req, res) => {
  try {
    const { messages } = req.body
    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: 'messages array is required' })
    }

    res.setHeader('Content-Type', 'text/event-stream')
    res.setHeader('Cache-Control', 'no-cache')
    res.setHeader('Connection', 'keep-alive')

    const stream = await openai.chat.completions.create({
      model: process.env.GPT_MODEL || 'gpt-4o',
      messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...messages],
      stream: true,
      max_tokens: 600,
      temperature: 0.7,
    })

    for await (const chunk of stream) {
      const content = chunk.choices[0]?.delta?.content || ''
      if (content) res.write(`data: ${JSON.stringify({ content })}\n\n`)
    }

    res.write('data: [DONE]\n\n')
    res.end()
  } catch (err) {
    console.error('Chat error:', err.message)
    if (!res.headersSent) {
      res.status(500).json({ error: 'Failed to get a response.' })
    } else {
      res.write(`data: ${JSON.stringify({ error: err.message })}\n\n`)
      res.end()
    }
  }
})

// Enquiry / lead capture
app.post('/api/enquiry', async (req, res) => {
  try {
    const { name, email, company, type, budget, message } = req.body
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and message are required.' })
    }

    console.log(`📬 New enquiry from ${name} (${email}) — ${type || 'General'}`)

    // Save to Google Sheets (non-blocking)
    saveEnquiryToSheet({ name, email, company, type, budget, message }).catch(console.error)

    res.json({ success: true })
  } catch (err) {
    console.error('Enquiry error:', err.message)
    res.status(500).json({ error: 'Failed to save enquiry.' })
  }
})

// Serve built frontend
const distPath = path.join(__dirname, 'dist')
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath))
  app.get('*', (req, res) => res.sendFile(path.join(distPath, 'index.html')))
}

app.listen(PORT, () => {
  console.log(`\n✅ Server running at http://localhost:${PORT}\n`)
})
