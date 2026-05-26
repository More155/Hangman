import { useEffect, useState } from "react"
import { doc, onSnapshot, setDoc, updateDoc, getDoc } from "firebase/firestore"
import { db } from "./firebase"

import Keyboard from "./components/Keyboard"
import Word from "./components/Word"
import HangmanDraw from "./components/HangmanDraw"
import GameStatus from "./components/GameStatus"
import SpinnerLoader from "./components/SpinnerLoader"

import RoomLogin from "./components/Room/RoomLogin"
import RoomStatus from "./components/Room/RoomStatus"
import GameControls from "./components/Room/GameControls"
import WordInput from "./components/Room/WordInput"
import SoloGame from "./SoloGame"

import { toast, Toaster } from "sonner"

type GameStatusType = "waiting_word" | "playing" | "won" | "lost"
type TurnType = "player1" | "player2"
type Mode = "menu" | "solo" | "multiplayer"

interface Players {
  player1?: string
  player2?: string
}

interface GameData {
  word: string
  guessedLetters: string[]
  status: GameStatusType
  maxWrong: number
  players: Players
  turn: TurnType          
  wordOwner: TurnType     
}

function App() {
  const [roomId, setRoomId] = useState<string | null>(
    localStorage.getItem("roomId")
  )

  const [playerId] = useState<string>(() => {
    const stored = localStorage.getItem("playerId")
    if (stored) return stored
    const id = crypto.randomUUID()
    localStorage.setItem("playerId", id)
    return id
  })

  const [word, setWord] = useState("")
  const [guessedLetters, setGuessedLetters] = useState<string[]>([])
  const [status, setStatus] = useState<GameStatusType>("playing")
  const [players, setPlayers] = useState<Players>({})
  const [turn, setTurn] = useState<TurnType>("player1")
  const [wordOwner, setWordOwner] = useState<TurnType>("player1")
  const [loading, setLoading] = useState(true)
  const [mode, setMode] = useState<Mode>("menu")
  const [hasJoined, setHasJoined] = useState(false)

  const maxWrong = 6

  async function leaveRoom() {
    if (!roomId) return

    await setDoc(doc(db, "games", roomId), {}, { merge: false })
    localStorage.removeItem("roomId")

    setRoomId(null)
    setWord("")
    setGuessedLetters([])
    setPlayers({})
    setTurn("player1")
    setWordOwner("player1")
    setStatus("playing")
    setLoading(false)
    setMode("menu")
    setHasJoined(false)
  }

  useEffect(() => {
    if (!roomId) return
    const gameRef = doc(db, "games", roomId)

    // using snapshot to fix room issues

    const unsubscribe = onSnapshot(gameRef, async snapshot => {
      if (!snapshot.exists() || Object.keys(snapshot.data() || {}).length === 0) {
        if (hasJoined) leaveRoom()
        return
      }

      const data = snapshot.data() as GameData

      if (
        data.players.player1 !== playerId &&
        data.players.player2 !== playerId
      ) {
        if (!data.players.player1) {
          await updateDoc(gameRef, { "players.player1": playerId })
        } else if (!data.players.player2) {
          await updateDoc(gameRef, { "players.player2": playerId })
        }
      }

      setWord(data.word)
      setGuessedLetters(data.guessedLetters)
      setStatus(data.status)
      setPlayers(data.players)
      setTurn(data.turn)
      setWordOwner(data.wordOwner)
      setLoading(false)
    })

    return () => unsubscribe()
  }, [roomId, playerId, hasJoined])

  const myRole: TurnType | null =
    players.player1 === playerId
      ? "player1"
      : players.player2 === playerId
      ? "player2"
      : null

  const isMyTurn =
    myRole !== null &&
    myRole === turn &&
    myRole !== wordOwner &&
    status === "playing"

  const wrongGuesses = guessedLetters.filter(l => !word.includes(l)).length

  async function handleGuess(letter: string) {
    if (!isMyTurn || !roomId) return
    if (guessedLetters.includes(letter)) return

    const newGuessed = [...guessedLetters, letter]

    const hasWon = word.split("").every(l => newGuessed.includes(l))
    const hasLost =
      newGuessed.filter(l => !word.includes(l)).length >= maxWrong

    const newStatus: GameStatusType =
      hasWon ? "won" : hasLost ? "lost" : "playing"

    await updateDoc(doc(db, "games", roomId), {
      guessedLetters: newGuessed,
      status: newStatus,
    })
  }

  async function goToNextRound() {
    if (!roomId) return

    const nextWordOwner: TurnType =
      wordOwner === "player1" ? "player2" : "player1"

    const nextGuesser: TurnType = wordOwner

    await updateDoc(doc(db, "games", roomId), {
      status: "waiting_word",
      word: "",
      guessedLetters: [],
      turn: nextGuesser,
      wordOwner: nextWordOwner,
    })
  }

  async function submitNewWord(newWord: string) {
    if (!roomId || myRole !== wordOwner) return

    await updateDoc(doc(db, "games", roomId), {
      word: newWord.toLowerCase(),
      status: "playing",
    })
  }

  if (mode === "menu") {
    return (
      <>
        <Toaster
          position="top-center"
          toastOptions={{
            style: {
              background: "#fff",
              color: "#333",
              border: "1px solid #e5e5e5",
              borderRadius: "10px",
            },
          }}
        />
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
          <h1>Hangman</h1>

          <button onClick={() => setMode("solo")}>Solo Game</button>

          <button onClick={() => setMode("multiplayer")}>Multiplayer</button>
        </div>
      </>
    )
  }

  if (mode === "solo") {
    return <SoloGame />
  }

  if (mode === "multiplayer" && !roomId) {
    return (
      <RoomLogin
        onJoin={async (id, word) => {
          const gameRef = doc(db, "games", id)
          const snapshot = await getDoc(gameRef)
          const data = snapshot.data() as GameData | undefined

          if (snapshot.exists() && data) {
            const players = data.players || {}
            if (players.player1 && players.player2) {
              toast("This Room ID is already full. Please choose another.")
              return
            }
          }

          localStorage.setItem("roomId", id)
          setRoomId(id)
          setHasJoined(true)

          if (!data || !data.players) {
            await setDoc(gameRef, {
              word: word ? word.toLowerCase() : "",
              guessedLetters: [],
              status: word ? "playing" : "waiting_word",
              maxWrong,
              players: { player1: playerId },
              turn: "player2",
              wordOwner: "player1",
              createdAt: Date.now(),
            })
          } else {
            if (!data.players.player1) {
              await updateDoc(gameRef, { "players.player1": playerId })
            } else if (!data.players.player2) {
              await updateDoc(gameRef, { "players.player2": playerId })
            }
          }
        }}
      />
    )
  }

  if (loading) return <SpinnerLoader />

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "16px",
        position: "relative",
      }}
    >
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: "#fff",
            color: "#333",
            border: "1px solid #e5e5e5",
            borderRadius: "10px",
          },
        }}
      />

      <h1>Hangman Multiplayer</h1>


      <button
        onClick={leaveRoom}
        style={{
          position: "absolute",
          top: "16px",
          right: "16px",
          padding: "8px 12px",
          borderRadius: "8px",
          border: "1px solid #2a2e35",
          background: "#fff",
          cursor: "pointer",
        }}
      >
        Leave Room
      </button>

      <RoomStatus players={players} myRole={myRole} turn={turn} />

      {status === "waiting_word" && myRole === wordOwner && (
        <WordInput onSubmit={submitNewWord} />
      )}

      {status === "waiting_word" && myRole !== wordOwner && (
        <p>Waiting for opponent to choose a word…</p>
      )}

     {status !== "waiting_word" && (
  <>
    <HangmanDraw numberOfWrongGuesses={wrongGuesses} />
    <Word word={word} guessedLetters={guessedLetters} />

    <GameStatus status={status} />

    {myRole !== wordOwner && status === "playing" && (
      <Keyboard
        onGuess={handleGuess}
        guessedLetters={guessedLetters}
        disabled={!isMyTurn}
      />
    )}
    
    {status === "lost" && (
      <p style={{ fontWeight: "bold", marginTop: "8px" }}>
        Your word was: {word.toUpperCase()}
      </p>
    )}
  </>
)}

{(status === "won" || status === "lost") && (
  <GameControls onRestart={goToNextRound} />
)}

    </div>
  )
}

export default App
