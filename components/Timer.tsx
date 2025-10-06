
interface TimerProps {
  timeLeft: number
}

export default function Timer({ timeLeft }: TimerProps) {
  return (
    <div className="text-white font-semibold text-lg">
      ⏱ {timeLeft}s
    </div>
  )
}
