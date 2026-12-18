import { describe, it, expect } from "vitest"
import reducer, { toggleLike, clearLiked } from "./likedSlice"

const song = { id: 1, title: "Time", duration: 200 }

describe("likedSlice", () => {
  it("aggiunge un brano ai preferiti", () => {
    const state = reducer({ songs: [] }, toggleLike(song))
    expect(state.songs).toEqual([song])
  })

  it("toglie il brano se è già presente", () => {
    const state = reducer({ songs: [song] }, toggleLike(song))
    expect(state.songs).toEqual([])
  })

  it("svuota tutti i preferiti", () => {
    const state = reducer({ songs: [song, { id: 2 }] }, clearLiked())
    expect(state.songs).toEqual([])
  })
})