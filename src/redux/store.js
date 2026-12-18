import { configureStore } from "@reduxjs/toolkit"
import searchReducer from "./searchSlice"
import likedReducer from "./likedSlice"
import homeReducer from "./homeSlice"
import playerReducer from "./playerSlice"
import recentReducer from "./recentSlice"
import { deezerApi } from "./deezerApi"
import { loadState, saveState } from "./storage"

export const store = configureStore({
  reducer: {
    search: searchReducer,
    liked: likedReducer,
    home: homeReducer,
    player: playerReducer,
    recent: recentReducer,
    [deezerApi.reducerPath]: deezerApi.reducer,
  },
  preloadedState: loadState(),
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(deezerApi.middleware),
})

store.subscribe(() => {
  const { liked, recent } = store.getState()
  saveState({ liked, recent })
})