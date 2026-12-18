import { createSlice } from "@reduxjs/toolkit"

const playerSlice = createSlice({
  name: "player",
  initialState: {
    queue: [],
    index: 0,
    isPlaying: false,
    shuffle: false,
    repeat: false,
  },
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
    toggleShuffle: (state) => {
      state.shuffle = !state.shuffle
    },
    toggleRepeat: (state) => {
      state.repeat = !state.repeat
    },
    next: (state) => {
      if (state.queue.length === 0) return
      if (state.shuffle && state.queue.length > 1) {
        let random = state.index
        while (random === state.index) {
          random = Math.floor(Math.random() * state.queue.length)
        }
        state.index = random
      } else if (state.index < state.queue.length - 1) {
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

export const {
  playQueue,
  togglePlay,
  setPlaying,
  toggleShuffle,
  toggleRepeat,
  next,
  prev,
} = playerSlice.actions
export default playerSlice.reducer