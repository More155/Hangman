import { useState } from "react"
import Keyboard from "./components/Keyboard"
import Word from "./components/Word"
import HangmanDraw from "./components/HangmanDraw"
import GameStatus from "./components/GameStatus"
import { getRandomWord } from "./utils/soloWords"

type GameStatusType = "playing" | "won" | "lost"

const MAX_WRONG = 6

export default function SoloGame() {
  const [word, setWord] = useState(() => getRandomWord())
  const [guessedLetters, setGuessedLetters] = useState<string[]>([])
  const [status, setStatus] = useState<GameStatusType>("playing")

  const wrongGuesses = guessedLetters.filter(l => !word.includes(l)).length

  function handleGuess(letter: string) {
    if (status !== "playing") return
    if (guessedLetters.includes(letter)) return

    const newGuessed = [...guessedLetters, letter]
    setGuessedLetters(newGuessed)

    const hasWon = word.split("").every(l => newGuessed.includes(l))
    const hasLost =
      newGuessed.filter(l => !word.includes(l)).length >= MAX_WRONG

    if (hasWon) setStatus("won")
    else if (hasLost) setStatus("lost")
  }

  function restartGame() {
    setWord(getRandomWord())
    setGuessedLetters([])
    setStatus("playing")
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "16px",
      }}
    >
      <h1>Hangman — Solo Mode</h1>

      <HangmanDraw numberOfWrongGuesses={wrongGuesses} />
      <Word word={word} guessedLetters={guessedLetters} />
      <GameStatus status={status} />

      <Keyboard
        onGuess={handleGuess}
        guessedLetters={guessedLetters}
        disabled={status !== "playing"}
      />
      
        {status === "lost" && (
        <p style={{ fontWeight: "bold", marginTop: "8px" }}>
          Your word was: {word.toUpperCase()}
        </p>
      )}
      
      {(status === "won" || status === "lost") && (
        <button onClick={restartGame}>
          Play again 🔄
        </button>
      )}
    </div>
  )
}
