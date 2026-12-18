import { useParams } from "react-router-dom"
import { useDispatch } from "react-redux"
import { useGetArtistSongsQuery } from "../redux/deezerApi"
import { playQueue } from "../redux/playerSlice"
import SongCard from "../component/SongCard"

const Artist = () => {
    const { nome } = useParams()
    const dispatch = useDispatch()
    const { data: songs, isLoading, isError } = useGetArtistSongsQuery(nome)

    return (
        <div>
            <h1>{nome}</h1>

            {isLoading && <p>Caricamento...</p>}
            {isError && <p>Errore nel caricamento dei brani.</p>}
            {songs && songs.length === 0 && <p>Nessun brano trovato.</p>}

            {songs && songs.length > 0 && (
                <>
                    <button
                        className="clear-btn"
                        onClick={() => dispatch(playQueue({ queue: songs, index: 0 }))}
                    >
                        ▶ Riproduci
                    </button>
                    <div className="song-grid">
                        {songs.map((song, i) => (
                            <SongCard key={song.id} song={song} queue={songs} index={i} />
                        ))}
                    </div>
                </>
            )}
        </div>
    )
}

export default Artist