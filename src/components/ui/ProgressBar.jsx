function ProgressBar({ value, max }) {
  const percent = max > 0 ? Math.min((value / max) * 100, 100) : 0
  return (
    <div className="h-2 w-full rounded-full bg-border" role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={max}>
      <div className="h-2 rounded-full bg-primary" style={{ width: `${percent}%` }}></div>
    </div>
  )
}

export default ProgressBar
