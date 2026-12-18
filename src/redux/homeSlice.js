import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"

const URL = "https://striveschool-api.herokuapp.com/api/deezer/search?q="

const CATEGORIES = [
  {
    id: "rock",
    title: "Rock",
    terms: ["queen", "nirvana", "led zeppelin", "pink floyd", "foo fighters"],
  },
  {
    id: "hiphop",
    title: "Hip-hop",
    terms: ["eminem", "kendrick lamar", "drake", "jay-z", "50 cent"],
  },
  {
    id: "indie",
    title: "Indie",
    terms: ["arctic monkeys", "the strokes", "tame impala", "radiohead", "the killers"],
  },
]

export const fetchHome = createAsyncThunk(
  "home/fetchHome",
  async (_, { signal }) => {
    return Promise.all(
      CATEGORIES.map(async (cat) => {
        const index = Math.floor(Math.random() * cat.terms.length)
        const term = cat.terms[index]

        const res = await fetch(URL + encodeURIComponent(term), { signal })
        if (!res.ok) throw new Error("Errore nel caricamento della Home")
        const json = await res.json()

        return {
          id: cat.id,
          title: cat.title,
          term,
          songs: json.data.slice(0, 8),
        }
      })
    )
  }
)

const homeSlice = createSlice({
  name: "home",
  initialState: { sections: [], status: "idle", error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchHome.pending, (state) => {
        state.status = "loading"
        state.error = null
      })
      .addCase(fetchHome.fulfilled, (state, action) => {
        state.status = "succeeded"
        state.sections = action.payload
      })
      .addCase(fetchHome.rejected, (state, action) => {
        if (action.meta.aborted) return
        state.status = "failed"
        state.error = action.error.message
      })
  },
})

export default homeSlice.reducer