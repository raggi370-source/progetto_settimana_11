import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { Provider } from "react-redux"
import { MemoryRouter } from "react-router-dom"
import { configureStore } from "@reduxjs/toolkit"
import likedReducer from "../redux/likedSlice"
import Favorites from "./Favorites"

const makeSong = (id, duration) => ({
  id,
  title: `Brano ${id}`,
  duration,
  artist: { name: "Artista" },
  album: { id: 1, title: "Album", cover_medium: "cover.jpg" },
})

describe("Favorites", () => {
  it("mostra conteggio e durata totale", () => {
    const store = configureStore({
      reducer: { liked: likedReducer },
      preloadedState: { liked: { songs: [makeSong(1, 120), makeSong(2, 90)] } },
    })

    render(
      <Provider store={store}>
        <MemoryRouter>
          <Favorites />
        </MemoryRouter>
      </Provider>
    )

    expect(screen.getByText(/2 brani/)).toBeTruthy()
    expect(screen.getByText(/3 min 30 s/)).toBeTruthy()
  })
})