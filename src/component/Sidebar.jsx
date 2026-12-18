import { NavLink } from "react-router-dom"
import SearchForm from "./SearchForm"

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <nav>
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/preferiti">Preferiti</NavLink>
      </nav>
      <SearchForm />
    </aside>
  )
}

export default Sidebar