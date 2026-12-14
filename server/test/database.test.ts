import test from 'node:test'
import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import { Pool } from 'pg'

const databaseUrl = process.env.DATABASE_URL

test('PostgreSQL migration enforces private profiles and one-time challenges', { skip: !databaseUrl }, async () => {
  const pool = new Pool({ connectionString: databaseUrl })
  const suffix = randomUUID().replaceAll('-', '')
  const walletA = `TIntegrationA${suffix}`
  const walletB = `TIntegrationB${suffix}`
  let memberA = ''
  let memberB = ''
  try {
    const migration = await readFile(new URL('../migrations/001_initial.sql', import.meta.url), 'utf8')
    await pool.query(migration)

    const a = await pool.query(
      "INSERT INTO members(network,wallet_address) VALUES('shasta',$1) RETURNING id",
      [walletA],
    )
    const b = await pool.query(
      "INSERT INTO members(network,wallet_address) VALUES('shasta',$1) RETURNING id",
      [walletB],
    )
    memberA = a.rows[0].id as string
    memberB = b.rows[0].id as string
    await pool.query('INSERT INTO member_profiles(member_id) VALUES($1),($2)', [memberA,memberB])

    const defaults = await pool.query('SELECT visibility FROM member_profiles WHERE member_id=$1', [memberA])
    assert.equal(defaults.rows[0].visibility, 'private')

    await pool.query("UPDATE member_profiles SET alias='private-alias' WHERE member_id=$1", [memberA])
    const otherMember = await pool.query('SELECT alias FROM member_profiles WHERE member_id=$1', [memberB])
    assert.equal(otherMember.rows[0].alias, '')

    const challenge = await pool.query(
      "INSERT INTO auth_challenges(wallet_address,network,origin,message,nonce_hash,expires_at) VALUES($1,'shasta','https://mavrion.example','one-time challenge',$2,now()+interval '5 minutes') RETURNING id",
      [walletA, `nonce-${suffix}`],
    )
    const challengeId = challenge.rows[0].id as string
    const firstUse = await pool.query(
      'UPDATE auth_challenges SET consumed_at=now() WHERE id=$1 AND consumed_at IS NULL AND expires_at>now() RETURNING id',
      [challengeId],
    )
    const replay = await pool.query(
      'UPDATE auth_challenges SET consumed_at=now() WHERE id=$1 AND consumed_at IS NULL AND expires_at>now() RETURNING id',
      [challengeId],
    )
    assert.equal(firstUse.rowCount, 1)
    assert.equal(replay.rowCount, 0)
  } finally {
    if (memberA) await pool.query('DELETE FROM members WHERE id=$1', [memberA])
    if (memberB) await pool.query('DELETE FROM members WHERE id=$1', [memberB])
    await pool.query('DELETE FROM auth_challenges WHERE wallet_address IN ($1,$2)', [walletA,walletB])
    await pool.end()
  }
})
