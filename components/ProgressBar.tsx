interface ProgressProps {
  current: number
  total: number
}

export default function ProgressBar({ current, total }: ProgressProps) {
  const progress = (current / total) * 100
  return (
    <div className="w-2/3 bg-white/20 rounded-full h-3">
      <div
        className="bg-white h-3 rounded-full transition-all"
        style={{ width: `${progress}%` }}
      />
    </div>
  )
}
