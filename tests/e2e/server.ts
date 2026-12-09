/**
 * TEST ONLY — serves the built app together with the in-memory test backend on one port,
 * so the browser tests exercise the real app code against a controllable server.
 *   bun run tests/e2e/server.ts   (after `bun run scripts/build.ts --dev`)
 */
import { join, normalize } from 'node:path'
import { seedPacks, type ReadyPack } from '../fake-backend/fakePlatform.ts'
import { aiResponse, FAKE_ANON_KEY, FakeSupabase } from '../fake-backend/fakeSupabase.ts'
import { asAiOutput, AUFGEBEN, SCHNELL, TISCH } from '../fixtures/words.ts'

const dist = join(import.meta.dir, '..', '..', 'dist')
const port = Number(process.env.PORT ?? 4174)

const ORIGIN = `http://localhost:${port}`
const speech = new Uint8Array(await Bun.file(join(import.meta.dir, '..', 'fixtures', 'speech.mp3')).arrayBuffer())
let backend = new FakeSupabase({ origin: ORIGIN })
let aiMode: 'ok' | 'error' | 'invalid' | 'slow' = 'ok'
/** Extra words the fake AI knows (scripts/site-shots.mjs teaches it words of other languages). */
let customWords: Record<string, unknown> = {}

const empty = { lemma: '', meanings: [], noun: null, verb: null, adjective: null, pos: 'other', cefr: 'A1' }

function configure() {
  backend.speechAudio = speech
  backend.aiReply = async (word) => {
    if (aiMode === 'slow') await new Promise((r) => setTimeout(r, 1500))
    if (aiMode === 'error') return new Response('upstream down', { status: 503 })
    if (aiMode === 'invalid') return aiResponse({ status: 'ok', lemma: word })
    const key = word.toLowerCase()
    if (customWords[key]) return aiResponse(customWords[key] as Record<string, unknown>)
    if (key === 'aufgeben' || key === 'gab') return aiResponse(asAiOutput(AUFGEBEN, key === 'gab' ? { input_note: '«gab» گذشتهٔ سادهٔ فعل «geben» است؛ این کارت برای «aufgeben» ساخته شد.' } : {}))
    if (key === 'tisch' || key === 'der tisch') return aiResponse(asAiOutput(TISCH))
    if (key === 'table') return aiResponse({ ...asAiOutput(TISCH), ...empty, status: 'wrong_language' })
    if (key === 'schnell') return aiResponse(asAiOutput(SCHNELL))
    if (key === 'strase') return aiResponse({ ...asAiOutput(TISCH), ...empty, status: 'misspelled', suggestion: 'Straße' })
    if (key === 'straße') {
      return aiResponse(asAiOutput({ ...TISCH, lemma: 'Straße', ipa: 'ˈʃtʁaːsə', noun: { article: 'die', plural: 'Straßen', genitive: 'Straße', pluralOnly: false },
        meanings: [{ ...TISCH.meanings[0]!, translation: 'خیابان' }], collocations: [] }))
    }
    const nouns: Record<string, ['der' | 'die' | 'das', string, string]> = {
      lampe: ['die', 'Lampe', 'چراغ'], stuhl: ['der', 'Stuhl', 'صندلی'], haus: ['das', 'Haus', 'خانه'], fenster: ['das', 'Fenster', 'پنجره'],
    }
    const nounKey = key.replace(/^(der|die|das) /, '')
    if (nouns[nounKey]) {
      const [article, lemma, meaning] = nouns[nounKey]
      return aiResponse(asAiOutput({ ...TISCH, lemma, noun: { article, plural: null, genitive: null, pluralOnly: false },
        meanings: [{ ...TISCH.meanings[0]!, translation: meaning }], collocations: [] }))
    }
    if (key === 'bescheid sagen') {
      return aiResponse(asAiOutput({ ...SCHNELL, lemma: 'Bescheid sagen', pos: 'phrase', cefr: 'B1', ipa: null, adjective: null, synonyms: ['informieren'], antonyms: [],
        meanings: [{ ...SCHNELL.meanings[0]!, translation: 'خبر دادن، اطلاع دادن' }] }))
    }
    if (key === "wie geht's dir?" || key === 'wie gehts dir?') {
      return aiResponse(asAiOutput({ ...SCHNELL, lemma: "Wie geht's dir?", pos: 'sentence', cefr: 'A1', ipa: null, adjective: null, synonyms: [], antonyms: [], collocations: [],
        meanings: [{ translation: 'حالت چطور است؟', note: 'خودمانی؛ به دوست و آشنا', examples: [] }],
        register: 'informal', frequency: 3, literal: null, alternatives: ['Wie geht es dir?', 'Wie läuft’s?'], reply: { de: 'Danke, gut. Und dir?', fa: 'ممنون، خوبم. تو چطوری؟' }, notes: null }))
    }
    if (key === 'die nase voll haben') {
      return aiResponse(asAiOutput({ ...SCHNELL, lemma: 'die Nase voll haben', pos: 'phrase', cefr: 'B1', ipa: null, adjective: null, synonyms: [], antonyms: [], collocations: [],
        meanings: [{ translation: 'خسته و کلافه شدن از چیزی', note: null, examples: SCHNELL.meanings[0]!.examples }],
        register: 'informal', frequency: 3, literal: '«دماغ را پُر داشتن»', alternatives: ['es satthaben'], reply: null, notes: null }))
    }
    if (/^wort[a-z]$/.test(key)) {
      return aiResponse(asAiOutput({ ...TISCH, lemma: `Wort${key.slice(4)}`, noun: { article: 'das', plural: 'Wörter', genitive: 'Wortes', pluralOnly: false },
        meanings: [{ ...TISCH.meanings[0]!, translation: 'واژهٔ آزمایشی' }], collocations: [] }))
    }
    return aiResponse({ ...asAiOutput(TISCH), ...empty, status: 'not_a_word' })
  }
}
configure()

Bun.serve({
  port,
  async fetch(req) {
    const url = new URL(req.url)
    const path = url.pathname

    if (path.startsWith('/__test/')) {
      const body = req.method === 'POST' ? ((await req.json().catch(() => ({}))) as Record<string, unknown>) : {}
      switch (path) {
        case '/__test/reset':
          backend = new FakeSupabase({ origin: ORIGIN, confirmEmail: body.confirmEmail === true, welcome: body.welcome === true })
          aiMode = 'ok'
          customWords = {}
          backend.aiLookup = (text) => {
  const found: Record<string, { word: string; meaning: string; note: string | null }[]> = {
    'میز': [
      { word: 'der Tisch', meaning: 'میز', note: 'واژهٔ عمومی برای هر میزی' },
      { word: 'der Schreibtisch', meaning: 'میز تحریر', note: 'میز کار و نوشتن' },
    ],
    table: [{ word: 'der Tisch', meaning: 'table', note: null }],
  }
  return aiResponse({ candidates: found[text] ?? [] })
}
configure()
          break
        case '/__test/forget-welcome':
          // as after migration 0003: existing accounts have not seen the tour yet
          for (const row of backend.tables.user_settings!) row.onboarded_at = null
          break
        case '/__test/captcha':
          backend.requireCaptcha = body.on === true
          break
        case '/__test/make-admin': {
          const user = backend.users.find((u) => u.email === String(body.email).toLowerCase())
          if (user) backend.tables.admins!.push({ user_id: user.id, created_at: new Date().toISOString() })
          break
        }
        case '/__test/seed-user':
          backend.seedUser(String(body.email), String(body.password), String(body.name ?? ''), typeof body.language === 'string' ? body.language : undefined)
          break
        case '/__test/seed-curated':
          seedPacks(backend, (await Bun.file(new URL('../../content/packs/curated.json', import.meta.url)).json()) as ReadyPack[])
          break
        case '/__test/platform':
          return Response.json({ ttsCalls: backend.requests.filter((r) => r === 'POST /functions/v1/tts').length, ...Object.fromEntries(['packs', 'pack_items', 'user_packs', 'feedback', 'card_reports', 'announcements', 'client_errors', 'user_limits', 'ai_credit_entries', 'ai_word_cache', 'tts_cache'].map((k) => [k, backend.tables[k]])) })
        case '/__test/ai-words':
          customWords = { ...customWords, ...(body.words as Record<string, unknown>) }
          break
        case '/__test/ai':
          aiMode = body.mode as typeof aiMode
          break
        case '/__test/clear-ai-logs':
          backend.tables.ai_generation_logs = []
          break
        case '/__test/offline':
          backend.offline = body.offline === true
          break
        case '/__test/latency':
          backend.latencyMs = Number(body.ms) || 0
          break
        case '/__test/shift-due': {
          // moves every card's due date into the past, as if days had gone by
          const ms = Number(body.days) * 86_400_000
          for (const card of backend.tables.cards!) {
            card.due = new Date(Date.parse(String(card.due)) - ms).toISOString()
            if (card.last_review) card.last_review = new Date(Date.parse(String(card.last_review)) - ms).toISOString()
            if (card.introduced_at) card.introduced_at = new Date(Date.parse(String(card.introduced_at)) - ms).toISOString()
            card.updated_at = new Date().toISOString().replace('Z', '000+00:00')
          }
          for (const event of backend.tables.review_events!) event.reviewed_at = new Date(Date.parse(String(event.reviewed_at)) - ms).toISOString()
          break
        }
        case '/__test/state':
          return Response.json({
            users: backend.users.length,
            words: backend.tables.words,
            cards: backend.tables.cards,
            reviews: backend.tables.review_events,
            settings: backend.tables.user_settings,
            quizSessions: backend.tables.quiz_sessions,
            quizAnswers: backend.tables.quiz_answers,
            logs: backend.tables.ai_generation_logs,
            aiCalls: backend.aiCalls,
            profiles: backend.tables.profiles,
          })
      }
      return Response.json({ ok: true })
    }

    if (/^\/(auth|rest|functions|openai|storage)\//.test(path)) {
      if (backend.offline) return new Response(null, { status: 503 }) // the browser is taken offline separately
      if (backend.latencyMs) await new Promise((r) => setTimeout(r, backend.latencyMs))
      return backend.handle(new Request(`${backend.origin}${path}${url.search}`, { method: req.method, headers: req.headers, body: req.method === 'GET' || req.method === 'HEAD' ? undefined : await req.arrayBuffer() }))
    }

    // the test version is the same build, served under /staging/
    const asset = path.startsWith('/staging/') ? path.slice('/staging'.length) : path
    if (asset === '/config.js') {
      const captcha = backend.requireCaptcha ? `, turnstileSiteKey: '1x00000000000000000000AA'` : ''
      return new Response(`window.HODHOD_CONFIG = { supabaseUrl: 'http://localhost:${port}', supabaseAnonKey: '${FAKE_ANON_KEY}'${captcha} }`, { headers: { 'content-type': 'text/javascript' } })
    }

    const clean = normalize(decodeURIComponent(asset)).replace(/^(\.\.[/\\])+/, '')
    const file = Bun.file(join(dist, clean === '/' ? 'index.html' : clean))
    return (await file.exists()) ? new Response(file) : new Response('not found', { status: 404 })
  },
})
console.log(`test server on http://localhost:${port}`)
