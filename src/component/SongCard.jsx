import { Link } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { toggleLike } from "../redux/likedSlice"
import { playQueue } from "../redux/playerSlice"
/*come e fatta la singola card */ 
const SongCard = ({ song, queue, index }) => {
    const dispatch = useDispatch()
    const isLiked = useSelector((state) =>
        state.liked.songs.some((s) => s.id === song.id)
    )
    const handlePlay = () => {
        dispatch(
            playQueue({
                queue: queue || [song],
                index: queue ? index : 0,
            })
        )
    }
    return (
        <article className="song-card">
            <button className="play-cover" onClick={handlePlay} aria-label="Riproduci">
                <img src={song.album.cover_medium} alt={song.album.title} />
                
            </button>
            <p className="song-title">{song.title}</p>
            <p className="song-meta">
                <Link to={`/artista/${encodeURIComponent(song.artist.name)}`}>
                    {song.artist.name}
                </Link>
            </p>
            <p className="song-meta">
                <Link to={`/album/${song.album.id}`}>{song.album.title}</Link>
            </p>
            <button
                className={isLiked ? "like-btn liked" : "like-btn"}
                onClick={() => dispatch(toggleLike(song))}
                aria-label={isLiked ? "Rimuovi dai preferiti" : "Aggiungi ai preferiti"}
            >
                {isLiked ? "♥" : "♡"}
            </button>
            <span className="play-icon">▶</span>
        </article>
    )
}

export default SongCard