import { configureStore } from "@reduxjs/toolkit"
import searchReducer from "./searchSlice"
import likedReducer from "./likedSlice"
import homeReducer from "./homeSlice"
import playerReducer from "./playerSlice"
import { deezerApi } from "./deezerApi"

export const store = configureStore({
  reducer: {
    search: searchReducer,
    liked: likedReducer,
    home: homeReducer,
    player: playerReducer,
    [deezerApi.reducerPath]: deezerApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(deezerApi.middleware),
})