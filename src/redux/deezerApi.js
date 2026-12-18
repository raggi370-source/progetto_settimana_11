import { createApi, fetchBaseQuery, retry } from "@reduxjs/toolkit/query/react"

const baseQuery = retry(
  fetchBaseQuery({
    baseUrl: "https://striveschool-api.herokuapp.com/api/deezer/",
    timeout: 10000,
  }),
  { maxRetries: 2 }
)

export const deezerApi = createApi({
  reducerPath: "deezerApi",
  baseQuery,
  endpoints: (builder) => ({
    getArtistSongs: builder.query({
      query: (name) => `search?q=${encodeURIComponent(`artist:"${name}"`)}`,
      transformResponse: (response) => response.data ?? [],
    }),
    getAlbum: builder.query({
      query: (id) => `album/${id}`,
      transformResponse: (album) => {
        if (!album || album.error || !album.tracks?.data) {
          throw new Error("Album non disponibile")
        }
        return {
          ...album,
          tracks: album.tracks.data.map((track) => ({
            ...track,
            album: {
              id: album.id,
              title: album.title,
              cover_medium: album.cover_medium,
            },
          })),
        }
      },
    }),
  }),
})

export const { useGetArtistSongsQuery, useGetAlbumQuery } = deezerApi