import { BrowserRouter, Routes, Route } from "react-router-dom"
import "./App.css"
import Layout from "./Layout";
import Artist from "./pages/Artist";
import Album from "./pages/Album";
import Home from "./pages/Home"
import SearchResults from "./pages/SearchResults"
import Favorites from "./pages/Favorites"
import NotFound from "./pages/NotFound"

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<SearchResults />} />
          <Route path="/preferiti" element={<Favorites />} />
          <Route path="/artista/:nome" element={<Artist />} />
          <Route path="/album/:id" element={<Album />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App