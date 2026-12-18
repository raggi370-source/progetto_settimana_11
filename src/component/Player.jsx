import { useEffect, useRef, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { next, prev, setPlaying, togglePlay } from "../redux/playerSlice"

const Player = () => {
  const dispatch = useDispatch()
  const { queue, index, isPlaying } = useSelector((state) => state.player)
  const audioRef = useRef(null)
  const [progress, setProgress] = useState(0)
  const song = queue[index]

  useEffect(() => {
    const audio = audioRef.current
    if (!audio || !song) return
    if (isPlaying) {
      audio.play().catch(() => dispatch(setPlaying(false)))
    } else {
      audio.pause()
    }
  }, [song, isPlaying, dispatch])

  if (!song) return null

  const handleTimeUpdate = () => {
    const audio = audioRef.current
    if (audio.duration) setProgress((audio.currentTime / audio.duration) * 100)
  }

  const handleSeek = (e) => {
    const audio = audioRef.current
    audio.currentTime = (e.target.value / 100) * audio.duration
  }

  return (
    <div className="player">
      <audio
        ref={audioRef}
        src={song.preview}
        onTimeUpdate={handleTimeUpdate}
        onEnded={() => dispatch(next())}
      />
      <div className="player-row">
        <img src={song.album.cover_medium} alt={song.album.title} />
        <div className="player-info">
          <strong>{song.title}</strong>
          <span>{song.artist.name}</span>
        </div>
        <div className="player-controls">
          <button onClick={() => dispatch(prev())} aria-label="Precedente">⏮</button>
          <button onClick={() => dispatch(togglePlay())} aria-label="Play/Pausa">
            {isPlaying ? "⏸" : "▶"}
          </button>
          <button onClick={() => dispatch(next())} aria-label="Successivo">⏭</button>
        </div>
      </div>
      <input
        className="player-progress"
        type="range"
        min="0"
        max="100"
        value={progress}
        onChange={handleSeek}
      />
    </div>
  )
}

export default Player