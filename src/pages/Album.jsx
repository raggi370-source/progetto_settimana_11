import { useEffect } from "react"
import { Link, useParams } from "react-router-dom"
import { useDispatch } from "react-redux"
import { useGetAlbumQuery } from "../redux/deezerApi"
import { playQueue } from "../redux/playerSlice"
import SongCard from "../component/SongCard"

const Album = () => {
    const { id } = useParams()
    const dispatch = useDispatch()
    const { data: album, isLoading, isError } = useGetAlbumQuery(id)

    useEffect(() => {
        if (album) {
            dispatch(playQueue({ queue: album.tracks, index: 0 }))
        }
    }, [album, dispatch])

    if (isLoading) return <p>Caricamento...</p>
    if (isError || !album) return <p>Album non trovato.</p>

    return (
        <div>
            <div className="album-header">
                <img src={album.cover_big} alt={album.title} />
                <div>
                    <h1>{album.title}</h1>
                    <p>
                        <Link to={`/artista/${encodeURIComponent(album.artist.name)}`}>
                            {album.artist.name}
                        </Link>{" "}
                        · {album.tracks.length} brani
                    </p>
                </div>
            </div>

            <div className="song-grid">
                {album.tracks.map((song, i) => (
                    <SongCard key={song.id} song={song} queue={album.tracks} index={i} />
                ))}
            </div>
        </div>
    )
}

export default Album