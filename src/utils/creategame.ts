import { collection, addDoc, serverTimestamp } from "firebase/firestore"
import { db } from "../firebase"

export async function createGame(word: string) {
  const docRef = await addDoc(collection(db, "games"), {
    word,
    guessedLetters: [],
    wrongGuesses: 0,
    maxWrong: 6,
    status: "playing",
    players: 1,
    createdAt: serverTimestamp(),
  })

  return docRef.id
}
