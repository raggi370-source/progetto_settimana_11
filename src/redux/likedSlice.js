import { createSlice } from "@reduxjs/toolkit"

const likedSlice = createSlice({
  name: "liked",
  initialState: { songs: [] },
  reducers: {
    toggleLike: (state, action) => {
      const song = action.payload
      const exists = state.songs.some((s) => s.id === song.id)
      if (exists) {
        state.songs = state.songs.filter((s) => s.id !== song.id)
      } else {
        state.songs.push(song)
      }
    },
    clearLiked: (state) => {
      state.songs = []
    },
  },
})

export const { toggleLike, clearLiked } = likedSlice.actions
export default likedSlice.reducer