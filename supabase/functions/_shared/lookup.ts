/**
 * Looking a word up the other way round: the learner types a word in their own language
 * ("منگنه", or "stapler" for an English speaker) and gets the words of the learned language
 * for it ("der Hefter", "die Heftmaschine", "tackern"). Picking one makes the usual card.
 * Shared by the client (instant feedback) and the AI function (never trust the client).
 */
import { validateWordInput } from './inputRules.ts'
import { pairNames, type LanguagePair } from './prompt.ts'

export const LOOKUP_VERSION = 'lookup_v1'
export const MAX_LOOKUP_LENGTH = 60
export const MAX_LOOKUP_WORDS = 5
export const MAX_CANDIDATES = 4

export interface LookupCandidate {
  /** the word in the learned language, as it would be typed into "new word" ("der Hefter") */
  word: string
  /** the sense it has, in the learner's own language */
  meaning: string
  /** when to use it rather than the others (register, region, nuance) */
  note: string | null
}

export type LookupInput = { ok: true; value: string; cacheKey: string } | { ok: false; code: 'empty' | 'too_long' | 'invalid_characters' }

/** Letters of any script, marks (Arabic vowels), spaces, hyphens, apostrophes, the Persian half-space. */
const LOOKUP_CHARS = /^[\p{L}\p{M}‌ '’-]+$/u

export function validateLookupInput(raw: unknown): LookupInput {
  if (typeof raw !== 'string') return { ok: false, code: 'empty' }
  const value = raw
    .normalize('NFC')
    .replace(/[​‍-‏‪-‮⁦-⁩﻿]/g, '') // invisible marks, but not the half-space
    .replace(/\s+/g, ' ')
    .replace(/^[\s"'„“”«»()[\].,;:!?؟،…-]+|[\s"'„“”«»()[\].,;:!?؟،…-]+$/g, '')
    .trim()
  if (!value) return { ok: false, code: 'empty' }
  if (value.length > MAX_LOOKUP_LENGTH || value.split(' ').length > MAX_LOOKUP_WORDS) return { ok: false, code: 'too_long' }
  if (!LOOKUP_CHARS.test(value)) return { ok: false, code: 'invalid_characters' }
  // the same word written with or without a half-space, capitals or Arabic vowel marks is one lookup
  const cacheKey = value.toLowerCase().replace(/‌/g, ' ').replace(/\p{M}/gu, '').replace(/\s+/g, ' ')
  return { ok: true, value, cacheKey }
}

/** Learning a language through itself has nothing to look up the other way round. */
export const canLookUp = (pair: LanguagePair): boolean => pair.target !== pair.native

export function lookupMessages(pair: LanguagePair, text: string): { system: string; user: string } {
  const n = pairNames(pair)
  const tl = n.target
  const nl = n.native
  const system = `You help learners of ${tl} whose own language is ${nl}. The learner typed a word or a short expression, usually in ${nl} (sometimes in another language), because they want to know how to say it in ${tl}.
Return the ${tl} words or fixed expressions that mean it, the most common and useful first, at most ${MAX_CANDIDATES}:
- "word": the ${tl} dictionary form, exactly as a learner would type it into a dictionary. Nouns with their definite article where ${tl} has articles (e.g. German "der Hefter"). Verbs in the infinitive. Latin script only, no explanations, no slashes, no brackets, no alternatives in one entry.
- "meaning": the sense this ${tl} word has, in ${nl}, a few words (${n.nativeRules}).
- "note": when to choose this one rather than the others (everyday vs formal, a region, a nuance, noun vs verb), in ${nl}, one short sentence; null when there is nothing useful to say.
Give several candidates only when they really differ (different senses of the typed word, a noun and its verb, everyday vs formal). Never invent words; never give a word that only looks similar.
If the typed text already is ${tl}, return it in its dictionary form as the only candidate. If it is not a real word or expression in any language, return an empty list.`
  return { system, user: `Look up in ${tl}: ${JSON.stringify(text)}` }
}

export const LOOKUP_SCHEMA = {
  type: 'object',
  properties: {
    candidates: {
      type: 'array',
      items: {
        type: 'object',
        properties: { word: { type: 'string' }, meaning: { type: 'string' }, note: { type: ['string', 'null'] } },
        required: ['word', 'meaning', 'note'],
        additionalProperties: false,
      },
    },
  },
  required: ['candidates'],
  additionalProperties: false,
}

const short = (value: unknown, max: number): string | null => {
  if (typeof value !== 'string') return null
  const text = value.normalize('NFC').replace(/\s+/g, ' ').trim()
  return text ? text.slice(0, max) : null
}

/**
 * Keeps only what can really be turned into a card: every word must pass the same input rules
 * as a typed word; duplicates (with or without the article) are dropped.
 * Returns null when the answer is not usable at all.
 */
export function readCandidates(text: string): LookupCandidate[] | null {
  let raw: unknown
  try {
    raw = JSON.parse(text)
  } catch {
    return null
  }
  const list = (raw as { candidates?: unknown } | null)?.candidates
  if (!Array.isArray(list)) return null
  const out: LookupCandidate[] = []
  const seen = new Set<string>()
  for (const item of list) {
    if (typeof item !== 'object' || item === null) continue
    const entry = item as Record<string, unknown>
    const checked = validateWordInput(entry.word)
    const meaning = short(entry.meaning, 120)
    if (!checked.ok || checked.kind !== 'word' || !meaning || seen.has(checked.cacheKey)) continue
    seen.add(checked.cacheKey)
    out.push({ word: checked.value, meaning, note: short(entry.note, 200) })
    if (out.length === MAX_CANDIDATES) break
  }
  return out
}
