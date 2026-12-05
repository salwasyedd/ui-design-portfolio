import { useEffect, useState } from 'react'
import { Pause, Play } from 'lucide-react'

const fmt = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

// Simulated player: a timer stands in for real audio, matching the simulated recording.
export default function AudioPlayer({ duration }) {
  const total = Math.max(duration, 1)
  const [playing, setPlaying] = useState(false)
  const [elapsed, setElapsed] = useState(0)

  useEffect(() => {
    if (!playing) return
    const t = setInterval(() => setElapsed((e) => e + 1), 1000)
    return () => clearInterval(t)
  }, [playing])

  useEffect(() => {
    if (elapsed >= total) {
      setPlaying(false)
      setElapsed(0)
    }
  }, [elapsed, total])

  return (
    <div className="audio-player">
      <button
        type="button"
        className="audio-btn"
        onClick={() => setPlaying(!playing)}
        aria-label={playing ? 'Pause voice note' : 'Play voice note'}
      >
        {playing ? <Pause size={22} aria-hidden="true" /> : <Play size={22} aria-hidden="true" />}
      </button>
      <div className="audio-main">
        <div
          className="audio-track"
          role="progressbar"
          aria-label="Voice note progress"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={elapsed}
        >
          <div className="audio-fill" style={{ width: `${(elapsed / total) * 100}%` }} />
        </div>
        <div className="audio-meta">
          <span>{fmt(elapsed)}</span>
          <span>{fmt(total)}</span>
        </div>
      </div>
    </div>
  )
}