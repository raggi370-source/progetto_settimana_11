import { describe, it, expect } from "vitest"
import recentReducer from "./recentSlice"
import { playQueue } from "./playerSlice"

describe("recentSlice", () => {
  it("mette in cima l'ultimo brano ascoltato, senza doppioni", () => {
    const queue = [{ id: 1 }, { id: 2 }]
    let state = recentReducer(undefined, playQueue({ queue, index: 0 }))
    state = recentReducer(state, playQueue({ queue, index: 1 }))
    state = recentReducer(state, playQueue({ queue, index: 0 }))
    expect(state.songs.map((s) => s.id)).toEqual([1, 2])
  })
})