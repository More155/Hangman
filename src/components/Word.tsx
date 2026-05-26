type WordProps = {
  word: string
  guessedLetters: string[]
}

function Word({ word, guessedLetters }: WordProps) {
  return (
    <div style={{ display: "flex", justifyContent: "center", gap: "12px", fontSize: "32px" }}>
      {word.split("").map((letter, index) => (
        <span
          key={index}
          style={{
            borderBottom: "3px solid black",
            width: "24px",
            textAlign: "center",
          }}
        > 
          {guessedLetters.includes(letter) ? letter.toUpperCase() : ""} 
        </span>
      ))}
    </div>
  )
}

export default Word
