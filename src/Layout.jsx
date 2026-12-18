import { Outlet } from "react-router-dom"
import Sidebar from "./component/Sidebar"
import MobileBar from "./component/MobileBar"

const Layout = () => {
  return (
    <div className="app-shell">
      <Sidebar />
      <MobileBar />
      <main className="app-main">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout