import { NavLink } from "react-router-dom"
import { useSelector } from "react-redux"
import { useTheme } from "../context/ThemeContext"
import SearchForm from "./SearchForm"

const MobileBar = () => {
  const { theme, toggleTheme } = useTheme()
  const count = useSelector((state) => state.liked.songs.length)

  return (
    <header className="mobile-bar">
      <NavLink to="/" end>Home</NavLink>
      <NavLink to="/preferiti">
        Preferiti {count > 0 && <span className="badge-count">{count}</span>}
      </NavLink>
      <SearchForm />
      <button className="theme-btn" onClick={toggleTheme} aria-label="Cambia tema">
        {theme === "dark" ? "☀" : "☾"}
      </button>
    </header>
  )
}

export default MobileBar