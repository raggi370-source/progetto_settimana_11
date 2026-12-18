import { useDispatch, useSelector } from "react-redux"
import { clearLiked } from "../redux/likedSlice"
import SongCard from "../component/SongCard"
import { playQueue } from "../redux/playerSlice"



const Favorites = () => {
    const dispatch = useDispatch()
    const songs = useSelector((state) => state.liked.songs)

    const totalSeconds = songs.reduce((sum, s) => sum + s.duration, 0)
    const minutes = Math.floor(totalSeconds / 60)
    const seconds = totalSeconds % 60

    return (
        <div>
            <h1>Preferiti</h1>

            {songs.length === 0 ? (
                <p>Non hai ancora nessun brano preferito. Premi il cuore su un brano!</p>
            ) : (
                <>
                    <p>
                        {songs.length} brani · {minutes} min {seconds} s
                    </p>
                    <button
                        className="clear-btn"
                        onClick={() => dispatch(playQueue({ queue: songs, index: 0 }))}
                    >
                        ▶ Riproduci tutti
                    </button>
                    <button className="clear-btn" onClick={() => dispatch(clearLiked())}>
                        Svuota
                    </button>
                    <div className="song-grid">
                        {songs.map((song, i) => (
                            <SongCard
                                key={song.id}
                                song={song}
                                queue={songs}
                                index={i} />

                        ))}
                    </div>
                </>
            )}
        </div>
    )
}

export default Favorites