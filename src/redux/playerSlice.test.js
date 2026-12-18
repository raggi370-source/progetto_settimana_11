import { describe, it, expect } from "vitest"
import reducer, { playQueue, next } from "./playerSlice"

const queue = [{ id: 1 }, { id: 2 }]

describe("playerSlice", () => {
  it("playQueue imposta coda e indice e avvia la riproduzione", () => {
    const state = reducer(undefined, playQueue({ queue, index: 1 }))
    expect(state.queue).toEqual(queue)
    expect(state.index).toBe(1)
    expect(state.isPlaying).toBe(true)
  })

  it("next avanza, e a fine coda ferma la riproduzione", () => {
    let state = reducer(undefined, playQueue({ queue, index: 0 }))
    state = reducer(state, next())
    expect(state.index).toBe(1)
    state = reducer(state, next())
    expect(state.index).toBe(1)
    expect(state.isPlaying).toBe(false)
  })
})