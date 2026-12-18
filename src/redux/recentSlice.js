import { createSlice } from "@reduxjs/toolkit"
import { playQueue } from "./playerSlice"

const recentSlice = createSlice({
  name: "recent",
  initialState: { songs: [] },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(playQueue, (state, action) => {
      const { queue, index } = action.payload
      const song = queue[index]
      if (!song) return
      state.songs = [song, ...state.songs.filter((s) => s.id !== song.id)].slice(0, 8)
    })
  },
})

export default recentSlice.reducer