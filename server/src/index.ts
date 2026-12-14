import Fastify from 'fastify'
import cookie from '@fastify/cookie'
import cors from '@fastify/cors'
import helmet from '@fastify/helmet'
import rateLimit from '@fastify/rate-limit'
import { Pool } from 'pg'
import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto'
import { TronWeb } from 'tronweb'

const required = ['DATABASE_URL','SESSION_SECRET','PUBLIC_APP_ORIGIN'] as const
for (const key of required) if (!process.env[key]) throw new Error(`Missing required environment variable: ${key}`)
const sessionSecret = process.env.SESSION_SECRET!
if (Buffer.byteLength(sessionSecret) < 32) throw new Error('SESSION_SECRET must contain at least 32 bytes.')
const publicAppUrl = new URL(process.env.PUBLIC_APP_ORIGIN!)
if (process.env.NODE_ENV === 'production' && publicAppUrl.protocol !== 'https:') throw new Error('PUBLIC_APP_ORIGIN must use HTTPS in production.')
const appOrigin = publicAppUrl.origin
const network = (process.env.TRON_NETWORK || 'shasta').toLowerCase()
if (network !== 'shasta') throw new Error('This initial API build is restricted to TRON Shasta testnet.')
const pool = new Pool({ connectionString: process.env.DATABASE_URL, max: 10, ssl: process.env.DATABASE_SSL === 'true' ? { rejectUnauthorized: true } : undefined })
const tron = new TronWeb({ fullHost: 'https://api.shasta.trongrid.io' })
const app = Fastify({ logger: { level: process.env.LOG_LEVEL || 'info', redact: ['req.headers.cookie','req.headers.authorization','res.headers.set-cookie'] }, trustProxy: true, bodyLimit: 16 * 1024 })
const SESSION_COOKIE = 'mavrion_session'
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7
const CHALLENGE_TTL_MS = 1000 * 60 * 5

function hash(value: string) { return createHmac('sha256', sessionSecret).update(value).digest('hex') }
function safeEqual(a: string, b: string) {
  const left = Buffer.from(a), right = Buffer.from(b)
  return left.length === right.length && timingSafeEqual(left, right)
}
function validAddress(value: unknown): value is string { return typeof value === 'string' && TronWeb.isAddress(value) && value.startsWith('T') }
function requireOrigin(request: { headers: { origin?: string } }, allowMissing = false) {
  const origin = request.headers.origin
  // Browsers commonly omit Origin on same-origin GET requests. Safe reads may
  // accept an absent header, but any supplied Origin must still match exactly.
  if ((origin === undefined && !allowMissing) || (origin !== undefined && origin !== appOrigin)) {
    throw Object.assign(new Error('Origin not allowed.'), { statusCode: 403 })
  }
}
async function currentSession(request: { cookies: Record<string, string | undefined> }) {
  const token = request.cookies[SESSION_COOKIE]
  if (!token) return null
  const result = await pool.query('SELECT s.member_id, s.csrf_hash, m.wallet_address, m.network, m.role FROM member_sessions s JOIN members m ON m.id=s.member_id WHERE s.token_hash=$1 AND s.expires_at>now()', [hash(token)])
  return result.rows[0] || null
}
async function requireSession(request: { headers: { origin?: string; 'x-csrf-token'?: string | string[] }; cookies: Record<string, string | undefined> }) {
  requireOrigin(request)
  const session = await currentSession(request)
  if (!session) throw Object.assign(new Error('Authentication required.'), { statusCode: 401 })
  const csrf = request.headers['x-csrf-token']
  if (typeof csrf !== 'string' || !safeEqual(hash(csrf), session.csrf_hash)) throw Object.assign(new Error('CSRF validation failed.'), { statusCode: 403 })
  return session
}

await app.register(helmet, { crossOriginResourcePolicy: { policy: 'same-site' } })
await app.register(cors, { origin: appOrigin, credentials: true, methods: ['GET','POST','PUT','DELETE','OPTIONS'], allowedHeaders: ['content-type','x-csrf-token'] })
await app.register(cookie)
await app.register(rateLimit, { max: 60, timeWindow: '1 minute' })

app.get('/health', async () => ({ status: 'ok', network, auth: 'wallet-signature' }))

app.post('/v1/auth/challenge', {
  config: { rateLimit: { max: 5, timeWindow: '1 minute' } },
  schema: {
    body: {
      type: 'object',
      additionalProperties: false,
      required: ['address'],
      properties: { address: { type: 'string', minLength: 34, maxLength: 36 } }
    }
  }
}, async (request, reply) => {
  requireOrigin(request)
  const body = request.body as { address: string }
  if (!validAddress(body.address)) return reply.code(400).send({ error: 'A valid TRON address is required.' })
  const wallet = tron.address.fromHex(tron.address.toHex(body.address))
  const nonce = randomBytes(32).toString('hex')
  const expires = new Date(Date.now() + CHALLENGE_TTL_MS)
  const message = [
    'MAVRION CLASSIC sign-in',
    `Origin: ${appOrigin}`,
    `Wallet: ${wallet}`,
    `Network: ${network}`,
    `Nonce: ${nonce}`,
    `Expires: ${expires.toISOString()}`,
  ].join('\n')
  await pool.query('INSERT INTO auth_challenges(wallet_address,network,origin,message,nonce_hash,expires_at) VALUES($1,$2,$3,$4,$5,$6)', [wallet,network,appOrigin,message,hash(nonce),expires])
  return { message, expiresAt: expires.toISOString() }
})

app.post('/v1/auth/verify', {
  config: { rateLimit: { max: 10, timeWindow: '1 minute' } },
  schema: {
    body: {
      type: 'object',
      additionalProperties: false,
      required: ['address','signature','message'],
      properties: {
        address: { type: 'string', minLength: 34, maxLength: 36 },
        signature: { type: 'string', minLength: 1, maxLength: 512 },
        message: { type: 'string', minLength: 1, maxLength: 1200 }
      }
    }
  }
}, async (request, reply) => {
  requireOrigin(request)
  const body = request.body as { address: string; signature: string; message: string }
  if (!validAddress(body.address)) return reply.code(400).send({ error: 'Invalid signature request.' })
  const wallet = tron.address.fromHex(tron.address.toHex(body.address))
  const challenge = await pool.query('SELECT id FROM auth_challenges WHERE wallet_address=$1 AND network=$2 AND origin=$3 AND message=$4 AND consumed_at IS NULL AND expires_at>now()', [wallet,network,appOrigin,body.message])
  if (!challenge.rows.length) return reply.code(401).send({ error: 'Challenge is invalid, expired or already used.' })
  const consumed = await pool.query('UPDATE auth_challenges SET consumed_at=now() WHERE id=$1 AND consumed_at IS NULL AND expires_at>now() RETURNING id', [challenge.rows[0].id])
  if (!consumed.rowCount) return reply.code(401).send({ error: 'Challenge already used.' })
  let recovered = ''
  try { recovered = await tron.trx.verifyMessageV2(body.message, body.signature) } catch { /* Invalid wallet signature; challenge stays consumed. */ }
  if (!recovered || !TronWeb.isAddress(recovered) || tron.address.fromHex(tron.address.toHex(recovered)) !== wallet) return reply.code(401).send({ error: 'Wallet signature could not be verified.' })

  const client = await pool.connect()
  try {
    await client.query('BEGIN')
    const founderAddress = process.env.FOUNDER_WALLET_ADDRESS || ''
    const isFounder = validAddress(founderAddress) && tron.address.fromHex(tron.address.toHex(founderAddress)) === wallet
    const member = await client.query("INSERT INTO members(network,wallet_address,role) VALUES($1,$2,CASE WHEN $3 THEN 'founder' ELSE 'member' END) ON CONFLICT(network,wallet_address) DO UPDATE SET role=CASE WHEN members.role='founder' OR $3 THEN 'founder' ELSE members.role END RETURNING id,role", [network,wallet,isFounder])
    await client.query('INSERT INTO member_profiles(member_id) VALUES($1) ON CONFLICT(member_id) DO NOTHING', [member.rows[0].id])
    const token = randomBytes(32).toString('base64url')
    const csrf = randomBytes(32).toString('base64url')
    const expires = new Date(Date.now()+SESSION_TTL_MS)
    await client.query('INSERT INTO member_sessions(token_hash,member_id,csrf_hash,expires_at) VALUES($1,$2,$3,$4)', [hash(token),member.rows[0].id,hash(csrf),expires])
    await client.query('INSERT INTO audit_events(member_id,event_type) VALUES($1,$2)', [member.rows[0].id,'member.wallet_login'])
    await client.query('COMMIT')
    reply.setCookie(SESSION_COOKIE, token, { path:'/', httpOnly:true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', expires })
    return { authenticated:true, csrfToken:csrf, wallet, network, role:member.rows[0].role, expiresAt:expires.toISOString() }
  } catch (error) {
    await client.query('ROLLBACK')
    throw error
  } finally { client.release() }
})

app.get('/v1/auth/csrf', async (request, reply) => {
  requireOrigin(request, true)
  const session = await currentSession(request)
  if (!session) return reply.code(401).send({ error:'Authentication required.' })
  const token = randomBytes(32).toString('base64url')
  await pool.query('UPDATE member_sessions SET csrf_hash=$2 WHERE token_hash=$1', [hash(request.cookies[SESSION_COOKIE]!),hash(token)])
  return { csrfToken:token }
})

app.get('/v1/me', async request => {
  requireOrigin(request, true)
  const session = await currentSession(request)
  if (!session) return { authenticated:false }
  const result = await pool.query('SELECT alias,bio,region,interests,visibility,updated_at FROM member_profiles WHERE member_id=$1', [session.member_id])
  return { authenticated:true, wallet:session.wallet_address, network:session.network, role:session.role, profile:result.rows[0] || null }
})

app.put('/v1/me/profile', {
  schema: {
    body: {
      type: 'object',
      additionalProperties: false,
      required: ['alias','bio','region','interests','visibility'],
      properties: {
        alias: { type: 'string', maxLength: 32 },
        bio: { type: 'string', maxLength: 240 },
        region: { type: 'string', maxLength: 40 },
        interests: { type: 'array', maxItems: 5, uniqueItems: true, items: { type: 'string', enum: ['vehicles','restoration','digital_art','events','history'] } },
        visibility: { type: 'string', enum: ['private','public'] }
      }
    }
  }
}, async (request, reply) => {
  const session = await requireSession(request)
  const body = request.body as { alias: string; bio: string; region: string; interests: string[]; visibility: 'private'|'public' }
  const result = await pool.query('UPDATE member_profiles SET alias=$2,bio=$3,region=$4,interests=$5::jsonb,visibility=$6,updated_at=now() WHERE member_id=$1 RETURNING alias,bio,region,interests,visibility,updated_at', [session.member_id,body.alias.trim(),body.bio.trim(),body.region.trim(),JSON.stringify(body.interests),body.visibility])
  await pool.query('INSERT INTO audit_events(member_id,event_type) VALUES($1,$2)', [session.member_id,'member.profile_updated'])
  return { profile:result.rows[0] }
})

app.post('/v1/auth/logout', async (request, reply) => {
  const session = await requireSession(request)
  await pool.query('DELETE FROM member_sessions WHERE token_hash=$1', [hash(request.cookies[SESSION_COOKIE]!)])
  reply.clearCookie(SESSION_COOKIE,{path:'/'})
  return { authenticated:false }
})

app.setErrorHandler((error, request, reply) => {
  request.log.error({ err:error }, 'request failed')
  const status = (error as {statusCode?:number}).statusCode || 500
  reply.code(status >= 400 && status < 600 ? status : 500).send({ error: status >= 500 ? 'Internal server error.' : error instanceof Error ? error.message : 'Request failed.' })
})

const host = process.env.HOST || '127.0.0.1'
const port = Number(process.env.PORT || 3000)
await app.listen({ host, port })
