import { describe, it, expect, vi, afterEach } from "vitest"
import { configureStore } from "@reduxjs/toolkit"
import searchReducer, { searchSongs } from "./searchSlice"

const makeStore = () => configureStore({ reducer: { search: searchReducer } })

afterEach(() => vi.restoreAllMocks())

describe("searchSongs", () => {
  it("salva i risultati quando la fetch va a buon fine", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue({
      ok: true,
      json: async () => ({ data: [{ id: 1, title: "Time" }] }),
    })
    const store = makeStore()
    await store.dispatch(searchSongs("pink floyd"))
    expect(store.getState().search.status).toBe("succeeded")
    expect(store.getState().search.results).toHaveLength(1)
  })

  it("segnala l'errore quando la risposta non è ok", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue({ ok: false })
    const store = makeStore()
    await store.dispatch(searchSongs("x"))
    expect(store.getState().search.status).toBe("failed")
    expect(store.getState().search.error).toBe("Errore nella ricerca")
  })
})