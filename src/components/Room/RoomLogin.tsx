import { useState } from "react"
import { toast, Toaster } from "sonner"

interface RoomLoginProps {
  onJoin: (roomId: string, word?: string) => void
}

export default function RoomLogin({ onJoin }: RoomLoginProps) {
  const [roomInput, setRoomInput] = useState("")
  const [wordInput, setWordInput] = useState("")

  const handleSubmit = () => {
    const roomId = roomInput.trim()
    const word = wordInput.trim()

    if (!roomId) {
      toast("Please enter a Room ID")
      return
    }

    if (word) {
      onJoin(roomId, word.toLowerCase())
    } else {
      onJoin(roomId)
    }
  }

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
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "12px",
          minHeight: "100vh",
          justifyContent: "center",
          border: "1px solid #ccc",
          padding: "24px",
          borderRadius: "8px",
        }}
      >
        <h1>Hangman Multiplayer</h1>

        <input
          type="text"
          placeholder="Room ID"
          value={roomInput}
          onChange={e => setRoomInput(e.target.value)}
        />

        <input
          type="text"
          placeholder="Word (optional)"
          value={wordInput}
          onChange={e => setWordInput(e.target.value)}
        />

        <button
          onClick={handleSubmit}
        >
          Join / Create Room
        </button>
      </div>
    </>
  )
}
