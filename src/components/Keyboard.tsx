interface KeyboardProps {
  onGuess: (letter: string) => void
  guessedLetters: string[]
  disabled?: boolean
}

export default function Keyboard({
  onGuess,
  guessedLetters,
  disabled = false,
}: KeyboardProps) {
  const letters = "abcdefghijklmnopqrstuvwxyz".split("")

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 3fr)",gap: "10px",
        maxWidth: "420px",
        margin: "0 auto", }}>
      {letters.map(letter => (
        <button
          key={letter}
          onClick={() => onGuess(letter)}
          disabled={disabled || guessedLetters.includes(letter)}
          className="key"
        >
          {letter}

          <span className="strike" aria-hidden="true" />

        </button>
      ))}
    </div>
  )
}


