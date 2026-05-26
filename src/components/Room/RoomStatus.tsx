interface RoomStatusProps {
  players: {
    player1?: string
    player2?: string
  }
  myRole: "player1" | "player2" | null
  turn: "player1" | "player2"
}

export default function RoomStatus({ players, myRole, turn }: RoomStatusProps) {
  return (
    <div style={{ textAlign: "center" }}>
      <p>Player 1: {players.player1 ? " ● Connected" : " ○ Waiting"}</p>
      <p>Player 2: {players.player2 ? " ● Connected" : " ○ Waiting"}</p>

      {myRole && (
        <p>
          {turn === myRole ? "Your turn ●" : "Opponent's turn ○"}
        </p>
      )}
    </div>
  )
}


