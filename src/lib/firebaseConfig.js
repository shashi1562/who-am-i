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
