import { useState } from "react"

interface WordInputProps {
  onSubmit: (word: string) => void
}

export default function WordInput({ onSubmit }: WordInputProps) {
  const [word, setWord] = useState("")

  return (
    <div style={{ display: "flex", gap: "8px" }}>
      <input
        type="text"
        placeholder="Enter new word"
        value={word}
        onChange={e => setWord(e.target.value)}
      />
      <button
        onClick={() => {
          if (word.trim()) onSubmit(word)
        }}
      >
        Start round
      </button>
    </div>
  )
}
