import { useEffect, useState } from "react"
import { useSearchParams } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { searchSongs } from "../redux/searchSlice"
import SongCard from "../component/SongCard"
import "../css/nontrovato.css"



const SearchResults = () => {
  const [searchParams] = useSearchParams()
  const q = searchParams.get("q")
  const dispatch = useDispatch()
  const { results, status, error } = useSelector((state) => state.search)
  const [sortBy, setSortBy] = useState("rilevanza")

  useEffect(() => {
    if (!q) return
    const promise = dispatch(searchSongs(q))
    return () => promise.abort()
  }, [q, dispatch])

  const noResults = status === "succeeded" && results.length === 0

  let sorted = results
  if (sortBy === "titolo") {
    sorted = results.toSorted((a, b) => a.title.localeCompare(b.title))
  } else if (sortBy === "durata") {
    sorted = results.toSorted((a, b) => a.duration - b.duration)
  }

  return (
    <div>
      <h1>Risultati per "{q}"</h1>

      {!noResults && (
        <div className="sort-bar">
          {["rilevanza", "titolo", "durata"].map((option) => (
            <button
              key={option}
              className={sortBy === option ? "active" : ""}
              onClick={() => setSortBy(option)}
            >
              {option}
            </button>
          ))}
        </div>
      )}

      {status === "loading" && <p>Caricamento...</p>}
      {status === "failed" && <p>{error}</p>}

      {noResults && (
        <div className="empty-state" role="status">
          <div className="empty-art">
            <div className="empty-record"></div>
            <span className="empty-lens">🔍</span>
          </div>
          <h2>Nessun risultato per "{q}"</h2>
          <p>Controlla di aver scritto bene, oppure prova con un altro artista o titolo.</p>
        </div>
      )}

      <div className="song-grid">
        {sorted.map((song, i) => (
          <SongCard key={song.id} song={song} queue={sorted} index={i} />
        ))}
      </div>
    </div>
  )
}

export default SearchResults