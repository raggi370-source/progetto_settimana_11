import { createSlice } from "@reduxjs/toolkit"

const playerSlice = createSlice({
  name: "player",
  initialState: { queue: [], index: 0, isPlaying: false },
  reducers: {
    playQueue: (state, action) => {
      state.queue = action.payload.queue
      state.index = action.payload.index
      state.isPlaying = true
    },
    togglePlay: (state) => {
      state.isPlaying = !state.isPlaying
    },
    setPlaying: (state, action) => {
      state.isPlaying = action.payload
    },
    next: (state) => {
      if (state.index < state.queue.length - 1) {
        state.index += 1
      } else {
        state.isPlaying = false
      }
    },
    prev: (state) => {
      if (state.index > 0) state.index -= 1
    },
  },
})

export const { playQueue, togglePlay, setPlaying, next, prev } = playerSlice.actions
export default playerSlice.reducer