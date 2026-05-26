interface GameControlsProps {
  onRestart: () => void
}

export default function GameControls({ onRestart }: GameControlsProps) {
  return (
    <div>
      <button onClick={onRestart}>
        Next round 🔄
      </button>
    </div>
  )
}
