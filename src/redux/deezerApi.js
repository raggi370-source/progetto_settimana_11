import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

export const deezerApi = createApi({
    reducerPath: "deezerApi",
    baseQuery: fetchBaseQuery({
        baseUrl: "https://striveschool-api.herokuapp.com/api/deezer/",
    }),
    endpoints: (builder) => ({
        getArtistSongs: builder.query({
            query: (name) => `search?q=${encodeURIComponent(`artist:"${name}"`)}`,
            transformResponse: (response) => response.data,
        }),
        getAlbum: builder.query({
            query: (id) => `album/${id}`,
            transformResponse: (album) => ({
                ...album,
                tracks: album.tracks.data.map((track) => ({
                    ...track,
                    album: {
                        id: album.id,
                        title: album.title,
                        cover_medium: album.cover_medium,
                    },
                })),
            }),
        }),
    }),
})

export const { useGetArtistSongsQuery, useGetAlbumQuery } = deezerApi