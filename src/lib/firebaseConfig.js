// A Firebase web config is a public identifier, not a secret: it ships in the
// bundle of every Firebase web app. Access is controlled by the database
// rules in database.rules.json, not by hiding these values.
export const firebaseConfig = {
  apiKey: 'AIzaSyD0HOmZjHOXUNmX-ADjp0lh7AyyEF7quhs',
  authDomain: 'guessmynum.firebaseapp.com',
  databaseURL: 'https://guessmynum-default-rtdb.firebaseio.com',
  projectId: 'guessmynum',
  storageBucket: 'guessmynum.firebasestorage.app',
  messagingSenderId: '738422329905',
  appId: '1:738422329905:web:ba1ca8b849ec4c9b6ebb10',
}

// The top-level path this game owns. CineGuess uses rooms/ and groupRooms/
// in the same project; keeping them apart is what lets each have its own rules.
export const ROOMS = 'whoamiRooms'

// A list of room codes and when they were opened — and nothing else. It exists
// because nobody can be allowed to read whoamiRooms as a whole: read rules
// cascade downward, so a rule that let a client list rooms would also let it
// read every secret inside them.
export const INDEX = 'whoamiIndex'

// How long a room may sit untouched before a sweep removes it. A game runs
// well under an hour; twelve is generous.
export const ROOM_TTL_MS = 12 * 60 * 60 * 1000
