import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { fetchHome } from "../redux/homeSlice"
import SongCard from "../component/SongCard"

const Home = () => {
  const dispatch = useDispatch()
  const { sections, status, error } = useSelector((state) => state.home)
  const recent = useSelector((state) => state.recent.songs)

  useEffect(() => {
    const promise = dispatch(fetchHome())
    return () => promise.abort()
  }, [dispatch])

  return (
    <div>
      <h1>Home</h1>

      {status === "loading" && <p>Caricamento...</p>}
      {status === "failed" && <p>{error}</p>}

      {recent.length > 0 && (
        <section className="home-section">
          <h2>Ascoltati di recente</h2>
          <div className="song-grid">
            {recent.map((song, i) => (
              <SongCard key={song.id} song={song} queue={recent} index={i} />
            ))}
          </div>
        </section>
      )}

      {sections.map((section) => (
        <section key={section.id} className="home-section">
          <h2>{section.title}</h2>
          <p className="section-sub">Selezione casuale: {section.term}</p>
          <div className="song-grid">
            {section.songs.map((song, i) => (
              <SongCard
                key={song.id}
                song={song}
                queue={section.songs}
                index={i}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}

export default Home