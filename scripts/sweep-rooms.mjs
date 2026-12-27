/**
 * Remove abandoned rooms by hand.
 *
 *   node scripts/sweep-rooms.mjs          # delete what is past its time
 *   node scripts/sweep-rooms.mjs --dry    # list them, delete nothing
 *
 * The app also sweeps on its own whenever somebody opens a room, so this is
 * for a one-off tidy or a cron job.
 */
import { initializeApp } from 'firebase/app'
import { getAuth, signInAnonymously } from 'firebase/auth'
import { getDatabase, ref, get, remove } from 'firebase/database'
import { firebaseConfig, INDEX, ROOMS, ROOM_TTL_MS } from '../src/lib/firebaseConfig.js'
import { staleCodes } from '../src/lib/sweep.js'

const dry = process.argv.includes('--dry')
const app = initializeApp(firebaseConfig)
await signInAnonymously(getAuth(app))
const db = getDatabase(app)

let index = {}
try {
  index = (await get(ref(db, INDEX))).val() ?? {}
} catch (e) {
  console.error(`Cannot read the room index: ${e.code ?? e.message}`)
  console.error('The whoamiIndex rules are not published yet. Republish')
  console.error('database.rules.json, then run this again. Nothing was changed.')
  process.exit(1)
}
const total = Object.keys(index).length
const codes = staleCodes(index, { ttlMs: ROOM_TTL_MS, limit: 500 })

const hrs = (ROOM_TTL_MS / 3600000).toFixed(0)
console.log(`${total} room${total === 1 ? '' : 's'} in the index.`)
console.log(`${codes.length} untouched for more than ${hrs}h.`)

if (!codes.length) process.exit(0)
if (dry) {
  console.log('\n--dry: would remove ' + codes.join(', '))
  process.exit(0)
}

let gone = 0
for (const code of codes) {
  try {
    await remove(ref(db, `${ROOMS}/${code}`))
    await remove(ref(db, `${INDEX}/${code}`))
    gone++
  } catch (e) {
    console.error(`stopped at ${code}: ${e.code ?? e.message}`)
    console.error('If this is PERMISSION_DENIED, republish database.rules.json.')
    break
  }
}
console.log(`removed ${gone}`)
process.exit(0)
