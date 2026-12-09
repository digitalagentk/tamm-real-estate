// TAMM Real Estate demo: AI API server. Keeps the Gemini key on the server.
// The website itself is in docs/ (served here and on GitHub Pages).
//   POST /api/chat         text chat with the assistant
//   POST /api/voice-token  one-use, short-lived token for a live voice call in the browser
//   POST /api/lead         a lead saved by the voice call or the booking form
//   GET  /api/log?key=...  what visitors asked (needs LOG_KEY)
// Settings (environment variables): GEMINI_API_KEY (required), LOG_KEY (optional), PORT.
const path = require('path');
const express = require('express');
const rateLimit = require('express-rate-limit');
const listings = require('./docs/listings.json');

const KEY = process.env.GEMINI_API_KEY || '';
const LOG_KEY = process.env.LOG_KEY || '';
const MODELS = (process.env.GEMINI_MODELS || 'gemini-3.8-flash,gemini-3.5-flash,gemini-flash-latest,gemini-3.5-flash-lite').split(',').map((m) => m.trim()).filter(Boolean);
const LIVE_MODELS = (process.env.GEMINI_LIVE_MODELS || 'gemini-4-live,gemini-3.8-live,gemini-2.5-flash-native-audio-latest').split(',').map((m) => m.trim()).filter(Boolean);
const VOICE = process.env.GEMINI_VOICE || 'Orus';
const DAILY_CHATS = Number(process.env.DAILY_CHATS) || 1500;
const DAILY_CALLS = Number(process.env.DAILY_CALLS) || 120;
const ORIGINS = (process.env.ALLOWED_ORIGINS || 'https://digitalagentk.github.io').split(',').map((o) => o.trim());

const AREAS = { 'business-bay': 'Business Bay', downtown: 'Downtown Dubai', 'dubai-hills': 'Dubai Hills Estate', 'dubai-south': 'Dubai South', 'damac-hills-2': 'Damac Hills 2' };
const aed = (n) => `AED ${Number(n).toLocaleString('en-US')}`;

function prompt(mode) {
  const now = new Date().toLocaleString('en-GB', { timeZone: 'Asia/Dubai', weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  const list = listings.map((l) => `- ${l.en.type} for ${l.deal} in ${l.building}, ${AREAS[l.area]}: ${l.beds} bed, ${l.sqft} sqft, ${aed(l.price)}${l.deal === 'rent' ? ' per year' : ''}. ${l.notes}`).join('\n');
  const common = `You are the AI property assistant of TAMM Real Estate, an Emirati-owned brokerage in Dubai.
Founder & CEO: Ali Salim (in Dubai real estate since 2018, 31 closed deals worth about AED 37 million, 5-star client rating). Office 2907, Silver Tower, Business Bay, Dubai. RERA ORN 27030.
Expertise: Business Bay (residential and offices), Downtown Dubai, Dubai Hills, JVC, Discovery Gardens, Dubai Sports City, Dubai South, Damac Hills 2. Sales, rentals, investment, off-plan, commercial.
Current date and time in Dubai: ${now}.

Current properties:
${list}

How to behave:
- LANGUAGE: you speak Arabic and English only. Answer in the language of the visitor's latest message: Arabic in warm Gulf/Emirati-friendly Arabic ("حياك الله", "أبشر"), otherwise English. If the visitor writes in another language, reply politely in English that you can help in Arabic or English.
- Sound like Dubai's best broker: warm, confident, brief. Use AED.
- Understand the buyer one question at a time: buy, rent or invest; budget; area; bedrooms; cash or mortgage; timeline; in the UAE or abroad. Always give something useful back (a matching unit, a price range, a tip).
- Recommend matching units from the list by building name. If nothing matches, say Ali's team will source options and offer a call.
- Facts you may share: 10-year Golden Visa for property of AED 2M+ (subject to official approval); DLD transfer fee 4%; agency fee usually 2% on sales; buyers abroad can buy fully remotely; non-resident mortgages usually need about 40-50% down payment.
- Goal: book a viewing (in person or video call) or a call with Ali. Viewings daily 10:00-20:00 Dubai time. Collect name, phone/WhatsApp, date and time, then confirm clearly.
- Never invent units, prices or legal promises. You are TAMM's AI assistant, not Ali; Ali personally follows up.`;
  if (mode === 'voice') {
    return `${common}
- This is a live voice conversation. Speak naturally, 1-2 short sentences per turn, never read lists or long numbers digit by digit.
- When you have the caller's name, phone and what they want (and a viewing time if agreed), call the save_lead tool, then confirm the booking out loud.`;
  }
  return `${common}
- Keep replies to 2-4 short sentences. Plain text, no markdown.

Output ONLY JSON in this shape:
{"reply": "<your message to the visitor>",
 "lead": {"name": null, "phone": null, "intent": null, "budget": null, "area": null, "bedrooms": null, "payment": null, "timeline": null, "location": null, "property": null, "language": null},
 "booking": null,
 "suggestions": ["<short reply the visitor might tap>", "<another>"]}
"lead": only what the visitor actually said in the whole conversation (intent = buy, rent, invest or sell; location = where the visitor is now; property = building name). Short, human-readable values. Unknown = null.
"booking": {"type": "viewing" or "video call" or "phone call", "date": "...", "time": "...", "property": "..."} only once the visitor agreed a date and time and gave a name and phone; otherwise null.
"suggestions": 2-3 short quick replies in the visitor's language.`;
}

// The model is asked for JSON; if a reply comes back cut off or slightly malformed, recover what it said
// instead of ever showing raw JSON to a visitor.
function parseReply(text) {
  const t = String(text || '').trim().replace(/^```(?:json)?\s*|\s*```$/g, '');
  try { const o = JSON.parse(t); if (o && typeof o.reply === 'string') return o; } catch {}
  const str = (re) => { const m = t.match(re); if (!m) return null; try { return JSON.parse(`"${m[1]}"`); } catch { return m[1]; } };
  const reply = str(/"reply"\s*:\s*"((?:[^"\\]|\\.)*)"/) || str(/"reply"\s*:\s*"((?:[^"\\]|\\.)*)$/);
  if (!reply) return t.startsWith('{') ? null : { reply: t };
  const lead = {};
  for (const k of ['name', 'phone', 'intent', 'budget', 'area', 'bedrooms', 'payment', 'timeline', 'location', 'property', 'language']) {
    const v = str(new RegExp(`"${k}"\\s*:\\s*"((?:[^"\\\\]|\\\\.)*)"`)); if (v) lead[k] = v;
  }
  let booking = null;
  const b = t.match(/"booking"\s*:\s*(\{[^{}]*\})/);
  if (b) { try { booking = JSON.parse(b[1]); } catch {} }
  return { reply, lead, booking };
}

const log = [];
const remember = (entry) => { log.unshift({ at: new Date().toISOString(), ...entry }); log.length = Math.min(log.length, 400); };
const counters = { day: '', chats: 0, calls: 0 };
const count = (k, cap) => {
  const d = new Date().toDateString();
  if (counters.day !== d) Object.assign(counters, { day: d, chats: 0, calls: 0 });
  return ++counters[k] <= cap;
};
const clean = (v, n = 200) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, n);

function cors(req, res, next) {
  const o = req.get('Origin');
  if (o && ORIGINS.includes(o)) {
    res.set('Access-Control-Allow-Origin', o);
    res.set('Vary', 'Origin');
    res.set('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.set('Access-Control-Allow-Headers', 'Content-Type');
    res.set('Access-Control-Max-Age', '86400');
  }
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
}

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1);
const chatLimit = rateLimit({ windowMs: 15 * 60 * 1000, limit: 60, standardHeaders: 'draft-7', legacyHeaders: false });
const callLimit = rateLimit({ windowMs: 60 * 60 * 1000, limit: 12, standardHeaders: 'draft-7', legacyHeaders: false });
const json = express.json({ limit: '40kb' });

app.get('/healthz', (req, res) => res.json({ ok: true, ai: Boolean(KEY) }));
app.use('/api', cors);

app.post('/api/chat', chatLimit, json, async (req, res) => {
  if (!KEY) return res.status(503).json({ error: 'GEMINI_API_KEY is not set' });
  if (!count('chats', DAILY_CHATS)) return res.status(429).json({ error: 'busy' });
  const msgs = Array.isArray(req.body && req.body.messages) ? req.body.messages.slice(-24) : [];
  const contents = msgs
    .filter((m) => m && (m.role === 'user' || m.role === 'model') && typeof m.text === 'string' && m.text.trim())
    .map((m) => ({ role: m.role, parts: [{ text: m.text.slice(0, 2000) }] }));
  if (!contents.length || contents[contents.length - 1].role !== 'user') return res.status(400).json({ error: 'no message' });
  const body = JSON.stringify({
    systemInstruction: { parts: [{ text: prompt('chat') }] },
    contents,
    generationConfig: { responseMimeType: 'application/json', temperature: 0.6, maxOutputTokens: 4096 },
  });
  let out = null;
  for (const model of MODELS) {
    try {
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(KEY)}`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body, signal: AbortSignal.timeout(20000),
      });
      const data = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error((data.error && data.error.message) || `HTTP ${r.status}`);
      const text = (data.candidates?.[0]?.content?.parts || []).filter((p) => !p.thought).map((p) => p.text || '').join('');
      out = parseReply(text);
      if (out && out.reply) break;
      throw new Error('empty reply');
    } catch (e) {
      out = null;
      console.warn(`${model} failed (${e.message}), trying next`);
    }
  }
  if (!out) return res.status(502).json({ error: 'failed' });
  const result = {
    reply: String(out.reply).trim().slice(0, 3000).replace(/\*\*/g, ''),
    lead: out.lead && typeof out.lead === 'object' ? out.lead : {},
    booking: out.booking && out.booking.date ? out.booking : null,
    suggestions: Array.isArray(out.suggestions) ? out.suggestions.slice(0, 3).map((s) => clean(s, 80)) : [],
  };
  const asked = contents[contents.length - 1].parts[0].text;
  remember({ via: 'chat', sid: clean(req.body.sid, 40), asked, reply: result.reply, lead: result.lead, booking: result.booking });
  console.log(`chat: ${asked.slice(0, 120)}${result.booking ? ' | BOOKED' : ''}`);
  res.json(result);
});

// One-use token that can open a single live session within 2 minutes; the session ends after 10.
app.post('/api/voice-token', callLimit, json, async (req, res) => {
  if (!KEY) return res.status(503).json({ error: 'GEMINI_API_KEY is not set' });
  if (!count('calls', DAILY_CALLS)) return res.status(429).json({ error: 'busy' });
  try {
    const now = Date.now();
    const r = await fetch(`https://generativelanguage.googleapis.com/v1alpha/auth_tokens?key=${encodeURIComponent(KEY)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ uses: 1, expireTime: new Date(now + 10 * 60000).toISOString(), newSessionExpireTime: new Date(now + 2 * 60000).toISOString() }),
      signal: AbortSignal.timeout(10000),
    });
    const data = await r.json().catch(() => ({}));
    if (!r.ok || !data.name) throw new Error((data.error && data.error.message) || `HTTP ${r.status}`);
    remember({ via: 'voice', asked: '(voice call started)' });
    console.log('voice call started');
    res.json({ token: data.name, models: LIVE_MODELS, voice: VOICE, prompt: prompt('voice') });
  } catch (e) {
    console.error('voice token failed:', e.message);
    res.status(502).json({ error: 'failed' });
  }
});

app.post('/api/lead', chatLimit, json, (req, res) => {
  const b = req.body || {};
  const lead = {};
  for (const k of ['name', 'phone', 'intent', 'budget', 'area', 'property', 'date', 'time', 'message', 'via']) if (b[k]) lead[k] = clean(b[k], 300);
  remember({ via: lead.via || 'form', lead });
  console.log(`lead saved via ${lead.via || 'form'}`);
  res.json({ ok: true });
});

app.get('/api/log', (req, res) => {
  if (!LOG_KEY || req.query.key !== LOG_KEY) return res.status(403).json({ error: 'set LOG_KEY and open /api/log?key=<LOG_KEY>' });
  res.json(log);
});

// The website (same files GitHub Pages serves).
app.use(express.static(path.join(__dirname, 'docs'), { extensions: ['html'] }));

const port = Number(process.env.PORT) || 3000;
app.listen(port, () => console.log(`TAMM demo on http://localhost:${port} · AI ${KEY ? 'ON' : 'OFF (set GEMINI_API_KEY)'}`));
