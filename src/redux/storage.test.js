import { describe, it, expect, beforeEach } from "vitest"
import { loadState, saveState } from "./storage"

beforeEach(() => localStorage.clear())

describe("storage", () => {
  it("salva e ricarica lo stato", () => {
    const state = { liked: { songs: [{ id: 1 }] }, recent: { songs: [] } }
    saveState(state)
    expect(loadState()).toEqual(state)
  })

  it("non si rompe se i dati salvati sono corrotti", () => {
    localStorage.setItem("spotify-state", "{rotto")
    expect(loadState()).toBeUndefined()
  })
})