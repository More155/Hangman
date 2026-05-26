type HangmanDrawProps = {
  numberOfWrongGuesses: number
}

const HangmanDraw = ({ numberOfWrongGuesses }: HangmanDrawProps) => {
  return (
    <svg height="250" width="200" className="hangman-draw">
      {/* Gallows */}
      <line x1="60" y1="20" x2="140" y2="20" stroke="#000" strokeWidth="4" />
      <line x1="140" y1="20" x2="140" y2="50" stroke="#000" strokeWidth="4" />
      <line x1="60" y1="20" x2="60" y2="230" stroke="#000" strokeWidth="4" />
      <line x1="20" y1="230" x2="100" y2="230" stroke="#000" strokeWidth="4" />

      {/* Head */}
      {numberOfWrongGuesses > 0 && (
        <circle cx="140" cy="70" r="20" stroke="#000" strokeWidth="4" fill="transparent" />
      )}

      {/* Body */}
      {numberOfWrongGuesses > 1 && (
        <line x1="140" y1="90" x2="140" y2="150" stroke="#000" strokeWidth="4" />
      )}

      {/* Left Arm */}
      {numberOfWrongGuesses > 2 && (
        <line x1="140" y1="110" x2="110" y2="130" stroke="#000" strokeWidth="4" />
      )}

      {/* Right Arm */}
      {numberOfWrongGuesses > 3 && (
        <line x1="140" y1="110" x2="170" y2="130" stroke="#000" strokeWidth="4" />
      )}

      {/* Left Leg */}
      {numberOfWrongGuesses > 4 && (
        <line x1="140" y1="150" x2="110" y2="190" stroke="#000" strokeWidth="4" />
      )}

      {/* Right Leg */}
      {numberOfWrongGuesses > 5 && (
        <line x1="140" y1="150" x2="170" y2="190" stroke="#000" strokeWidth="4" />
      )}
    </svg>
  )
}

export default HangmanDraw;