/**
 * Checks that a browser-style client can actually run a room.
 *
 * Run it after changing the Realtime Database rules:
 *   node scripts/check-db.mjs
 *
 * It signs in anonymously exactly like the game does, then exercises every
 * path the game writes, including the one rule the whole design rests on:
 * you must NOT be able to read your own secret while the room is live, and
 * you MUST be able to once it is done.
 */
import { initializeApp } from 'firebase/app'
import { getAuth, signInAnonymously } from 'firebase/auth'
import { getDatabase, ref as dbRef, set, get, remove } from 'firebase/database'
import { firebaseConfig, ROOMS } from '../src/lib/firebaseConfig.js'

const app = initializeApp(firebaseConfig)
const auth = getAuth(app)
const db = getDatabase(app)

const code = Array.from(
  { length: 6 },
  () => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.floor(Math.random() * 32)],
).join('')

let failed = false
const ok = (m) => console.log(`\u2713 ${m}`)
const bad = (m, e) => {
  failed = true
  console.error(`\u2717 ${m}${e ? `: ${e.code || e.message}` : ''}`)
}

let uid
try {
  const cred = await signInAnonymously(auth)
  uid = cred.user.uid
  ok(`anonymous sign-in  uid=${uid}`)
} catch (e) {
  bad('anonymous sign-in', e)
  console.error('  Enable it: Firebase console -> Authentication -> Sign-in method -> Anonymous')
  process.exit(1)
}

const room = `${ROOMS}/${code}`
const at = (p) => dbRef(db, `${room}/${p}`)

try {
  await set(at('meta'), { status: 'playing', hostId: uid, createdAt: Date.now() })
  await set(at(`players/${uid}`), { name: 'check', joinedAt: Date.now() })
  await set(at(`progress/${uid}`), { turns: 0, score: 0, solved: false })
  await set(at('turn'), { seat: 0, pending: null })
  await set(at(`secrets/${uid}`), { actor: 'Test Actor', films: ['A', 'B'] })
  await set(at('secrets/someone-else'), { actor: 'Other Actor', films: ['C'] })
  ok(`write ${room}/{meta,players,progress,turn,secrets}`)
} catch (e) {
  bad(`write ${room}`, e)
  console.error('\n  The whoamiRooms rules are probably not published yet. From this repo:')
  console.error('    npx firebase-tools login')
  console.error('    npx firebase-tools deploy --only database --project guessmynum\n')
  process.exit(1)
}

for (const path of ['meta', 'players', 'progress', 'turn']) {
  try {
    await get(at(path))
    ok(`read ${path}`)
  } catch (e) {
    bad(`read ${path}`, e)
  }
}

// Somebody else's card must be readable — that is the whole game.
try {
  const snap = await get(at('secrets/someone-else'))
  snap.exists() ? ok("read another player's secret") : bad("another player's secret came back empty")
} catch (e) {
  bad("read another player's secret", e)
}

// Your own must NOT be, while the room is live.
try {
  await get(at(`secrets/${uid}`))
  bad(`read OWN secret while playing - the privacy rule is NOT in force`)
} catch {
  ok('own secret is denied while the room is live')
}

// ...and must be once it is done.
try {
  await set(at('meta/status'), 'done')
  const snap = await get(at(`secrets/${uid}`))
  snap.exists()
    ? ok('own secret is released once the room is done')
    : bad('own secret still hidden after the room finished')
} catch (e) {
  bad('own secret after the room is done', e)
}

try {
  await remove(dbRef(db, room))
  ok('cleaned up')
} catch (e) {
  bad('cleanup', e)
}

console.log(failed ? '\nFAILED' : '\nAll good.')
process.exit(failed ? 1 : 0)
