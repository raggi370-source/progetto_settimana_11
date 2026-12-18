import { NavLink } from "react-router-dom"
import SearchForm from "./SearchForm"
import { useSelector } from "react-redux"

const Sidebar = () => {
    const count = useSelector((state) => state.liked.songs.length)
  return (
    <aside className="sidebar">
      <nav>
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/preferiti">
        Preferiti 
        {count > 0 && <span className="badge-count">{count}</span>}
        </NavLink>
      </nav>
      <SearchForm />
    </aside>
  )
}

export default Sidebar