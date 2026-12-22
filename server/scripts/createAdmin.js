// Usage: node scripts/createAdmin.js <username> <password> [roll]
// Inserts a new row into logincrd. Password stored as plain text, per
// request — no hashing.
//
// Note: logincrd.user has no UNIQUE constraint in the current schema, so
// this always inserts a new row rather than updating an existing one —
// running it twice with the same username creates two rows. The login
// query takes the first match, so keep usernames unique by hand if you
// run this more than once per person.
import { pool } from '../db.js'

const [, , username, password, roll = 'admin'] = process.argv

if (!username || !password) {
  console.error('Usage: node scripts/createAdmin.js <username> <password> [roll]')
  process.exit(1)
}

await pool.query(
  'INSERT INTO logincrd (user, password, roll, is_enable) VALUES (?, ?, ?, 1)',
  [username, password, roll],
)

console.log(`Login "${username}" (roll: ${roll}) created.`)
process.exit(0)
