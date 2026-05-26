type GameStatusProps = {
  status: "playing" | "won" | "lost"
}

function GameStatus({ status }: GameStatusProps) {
  if (status === "won") {
    return <h2>The guesser won!</h2>
  }

  if (status === "lost") {
    return <h2>The guesser lost</h2>
  }

  return <h2>Guess the word</h2>
}

export default GameStatus;
