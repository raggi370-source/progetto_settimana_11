import { useEffect, useRef, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import {
  next,
  prev,
  setPlaying,
  togglePlay,
  toggleShuffle,
  toggleRepeat,
} from "../redux/playerSlice"

const formatTime = (s) => {
  if (!s || isNaN(s)) return "0:00"
  const m = Math.floor(s / 60)
  const sec = Math.floor(s % 60)
  return `${m}:${String(sec).padStart(2, "0")}`
}

const Player = () => {
  const dispatch = useDispatch()
  const { queue, index, isPlaying, shuffle, repeat } = useSelector(
    (state) => state.player
  )
  const song = queue[index]
  const audioRef = useRef(null)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.7)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio || !song) return
    if (isPlaying) {
      audio.play().catch((err) => {
        if (err.name !== "AbortError") {
          console.error("Impossibile riprodurre:", err)
          dispatch(setPlaying(false))
        }
      })
    } else {
      audio.pause()
    }
  }, [song, isPlaying, dispatch])

  useEffect(() => {
    audioRef.current.volume = volume
  }, [volume])

  const handleEnded = () => {
    if (repeat) {
      audioRef.current.currentTime = 0
      audioRef.current.play()
    } else {
      dispatch(next())
    }
  }

  const handleSeek = (e) => {
    audioRef.current.currentTime = Number(e.target.value)
  }

  return (
    <div className="player">
      <audio
        ref={audioRef}
        src={song?.preview}
        onTimeUpdate={(e) => setCurrentTime(e.target.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.target.duration)}
        onEnded={handleEnded}
        onError={() => console.error("Audio non caricato:", song?.preview)}
      />

      <div className="player-info">
        {song && (
          <>
            <img src={song.album.cover_medium} alt={song.album.title} />
            <div>
              <strong>{song.title}</strong>
              <span>{song.artist.name}</span>
            </div>
          </>
        )}
      </div>

      <div className="player-center">
        <div className="player-controls">
          <button
            className={shuffle ? "on" : ""}
            onClick={() => dispatch(toggleShuffle())}
            aria-label="Riproduzione casuale"
          >
            ⇄
          </button>
          <button onClick={() => dispatch(prev())} aria-label="Precedente">⏮</button>
          <button
            className="play-btn"
            onClick={() => dispatch(togglePlay())}
            aria-label="Play/Pausa"
          >
            {isPlaying ? "⏸" : "▶"}
          </button>
          <button onClick={() => dispatch(next())} aria-label="Successivo">⏭</button>
          <button
            className={repeat ? "on" : ""}
            onClick={() => dispatch(toggleRepeat())}
            aria-label="Ripeti"
          >
            ↻
          </button>
        </div>

        <div className="player-progress">
          <span>{formatTime(currentTime)}</span>
          <input
            type="range"
            min="0"
            max={duration || 1}
            step="0.1"
            value={currentTime}
            onChange={handleSeek}
          />
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      <div className="player-volume">
        <span>♪</span>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={(e) => setVolume(Number(e.target.value))}
        />
      </div>
    </div>
  )
}

export default Player