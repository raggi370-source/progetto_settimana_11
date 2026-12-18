import { useEffect, useState } from "react"
import { useSearchParams } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { searchSongs } from "../redux/searchSlice"
import SongCard from "../component/SongCard"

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

    let sorted = results
    if (sortBy === "titolo") {
        sorted = results.toSorted((a, b) => a.title.localeCompare(b.title))
    } else if (sortBy === "durata") {
        sorted = results.toSorted((a, b) => a.duration - b.duration)
    }

    return (
        <div>
            <h1>Risultati per "{q}"</h1>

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

            {status === "loading" && <p>Caricamento...</p>}
            {status === "failed" && <p>{error}</p>}

            <div className="song-grid">
                {sorted.map((song, i) => (
                    <SongCard
                        key={song.id}
                        song={song}
                        queue={sorted}
                        index={i} />
                ))}
            </div>
        </div>
    )
}

export default SearchResults