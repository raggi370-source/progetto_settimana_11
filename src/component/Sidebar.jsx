import { Link, NavLink } from "react-router-dom"
import { useSelector } from "react-redux"
import SearchForm from "./SearchForm"
import { useTheme } from "../context/ThemeContext"

const Sidebar = () => {
    const { theme, toggleTheme } = useTheme()
    const count = useSelector((state) => state.liked.songs.length)

    return (
        <aside className="sidebar">
            <div>
                <Link to="/" className="brand">
                    <svg viewBox="0 0 24 24" width="32" height="32" aria-hidden="true">
                        <circle cx="12" cy="12" r="12" fill="#1db954" />
                        <path d="M5.5 9.2c4.2-1.2 8.8-.9 13 1" stroke="#000" strokeWidth="1.8" fill="none" strokeLinecap="round" />
                        <path d="M6.2 12.4c3.6-.9 7.4-.6 11 1" stroke="#000" strokeWidth="1.6" fill="none" strokeLinecap="round" />
                        <path d="M7 15.5c3-.7 6-.4 9 .9" stroke="#000" strokeWidth="1.4" fill="none" strokeLinecap="round" />
                    </svg>
                    <span>Spotify</span>
                </Link>

                <nav>
                    <NavLink to="/" end>⌂ Home</NavLink>
                    <NavLink to="/preferiti">
                        ♥ Preferiti {count > 0 && <span className="badge-count">{count}</span>}
                    </NavLink>
                </nav>

                <SearchForm />


            </div>
            <button
                className="theme-btn"
                onClick={toggleTheme}>

                {theme === "dark" ? "☀ Tema chiaro" : "☾ Tema scuro"}
            </button>


            <div className="sidebar-bottom">
                <button className="btn-signup">Sign Up</button>
                <button className="btn-login">Login</button>
                <p className="legal">Cookie Policy | Privacy</p>
            </div>
        </aside>
    )
}

export default Sidebar