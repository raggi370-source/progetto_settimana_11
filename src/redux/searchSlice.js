import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"

const URL = "https://striveschool-api.herokuapp.com/api/deezer/search?q="

export const searchSongs = createAsyncThunk(
  "search/searchSongs",
  async (query, { signal }) => {
    const res = await fetch(URL + encodeURIComponent(query), { signal })
    if (!res.ok) throw new Error("Errore nella ricerca")
    const json = await res.json()
    return json.data
  }
)

const searchSlice = createSlice({
  name: "search",
  initialState: { results: [], status: "idle", error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(searchSongs.pending, (state) => {
        state.status = "loading"
        state.error = null
      })
      .addCase(searchSongs.fulfilled, (state, action) => {
        state.status = "succeeded"
        state.results = action.payload
      })
      .addCase(searchSongs.rejected, (state, action) => {
        if (action.meta.aborted) return
        state.status = "failed"
        state.error = action.error.message
      })
  },
})

export default searchSlice.reducer