import { createHash } from 'node:crypto'

// Short per-instance burst limit, in addition to the provider's quota.
const windows = new Map()
function limited(address) {
  const now = Date.now()
  for (const [key, entry] of windows) if (now >= entry.until) windows.delete(key)
  const key = createHash('sha256').update(address).digest('hex')
  const entry = windows.get(key) ?? { count: 0, until: now + 600000 }
  if (windows.size >= 3000 || entry.count >= 4) return true
  entry.count++
  windows.set(key, entry)
  return false
}

export default async function contact(req, res) {
  const { RESEND_API_KEY: key, CONTACT_FROM: from } = process.env
  const enabled = Boolean(key && from)
  res.setHeader('Cache-Control', 'no-store')
  if (req.method === 'GET') return res.status(200).json({ enabled })
  if (req.method !== 'POST') return res.status(405).end()
  if (!enabled) return res.status(503).end()
  if (req.headers.origin !== 'https://solunit.es') return res.status(403).end()
  if (!req.headers['content-type']?.startsWith('application/json')) return res.status(415).end()
  const { name, email, company = '', topic = '', message, website } = req.body ?? {}
  const line = (s, max) => typeof s === 'string' && s.length <= max && !/[\r\n]/.test(s)
  if (
    website ||
    !line(name, 120) ||
    !name.trim() ||
    !line(company, 160) ||
    !line(topic, 120) ||
    !line(email, 254) ||
    !/^[^\s@<>;,]+@[^\s@<>;,]+\.[^\s@<>;,]+$/.test(email) ||
    typeof message !== 'string' ||
    !message.trim() ||
    message.length > 2000
  )
    return res.status(400).end()
  if (limited(req.headers['x-real-ip'] || req.socket.remoteAddress || 'unknown'))
    return res.status(429).end()

  const text = [
    'Nombre: ' + name,
    'Empresa: ' + company,
    'Correo: ' + email,
    'Servicio: ' + topic,
    '',
    message,
  ].join('\n')
  const id = createHash('sha256')
    .update(text + Math.floor(Date.now() / 600000))
    .digest('hex')
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + key,
        'Content-Type': 'application/json',
        'Idempotency-Key': id,
      },
      body: JSON.stringify({
        from,
        to: ['info@solunit.es'],
        reply_to: email,
        subject: 'Nueva consulta desde Solunit',
        text,
      }),
      signal: AbortSignal.timeout(7000),
    })
    if (!response.ok || !(await response.json()).id) return res.status(502).end()
    return res.status(200).json({ accepted: true })
  } catch {
    return res.status(502).end()
  }
}
