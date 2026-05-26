import { ClipLoader } from "react-spinners"

interface SpinnerLoaderProps {
  size?: number
  color?: string
}

export default function SpinnerLoader({ size = 50, color = "#4A90E2" }: SpinnerLoaderProps) {
  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" }}>
      <ClipLoader size={size} color={color} />
    </div>
  )
}
