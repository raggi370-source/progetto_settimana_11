import { Outlet } from "react-router-dom"
import Sidebar from "./component/Sidebar"
import MobileBar from "./component/MobileBar"
import Player from "./component/Player"

const Layout = () => {
  return (
    <div className="app-shell">
      <Sidebar />
      <div className="app-content">
        <MobileBar />
        <nav className="top-links">
          <span>Trending</span>
          <span>Podcast</span>
          <span>Moods and genres</span>
          <span>New releases</span>
          <span>Discover</span>
        </nav>
        <main className="app-main">
          <Outlet />
        </main>
      </div>
      <Player />
    </div>
  )
}

export default Layout