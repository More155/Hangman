import { useState } from "react"

interface WordSetterProps {
  onSubmit: (word: string) => void
}

export default function WordSetter({ onSubmit }: WordSetterProps) {
  const [word, setWord] = useState("")

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "center" }}>
      <h2>Set a word for your opponent to guess</h2>
      <input
        type="text"
        placeholder="Enter Word"
        value={word}
        onChange={e => setWord(e.target.value)}
      />
      <button
        onClick={() => {
          if (!word.trim()) return
          onSubmit(word.trim())
          setWord("")
        }}
      >
        Submit Word
      </button>
    </div>
  )
}
