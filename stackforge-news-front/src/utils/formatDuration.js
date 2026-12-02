export function formatDuration(seconds) {
  if (!seconds && seconds !== 0) return '0:00'
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

export function formatMinutes(minutes) {
  if (!minutes && minutes !== 0) return '0 min'
  return `${minutes} min`
}