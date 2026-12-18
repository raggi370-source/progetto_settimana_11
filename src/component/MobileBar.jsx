import { NavLink } from "react-router-dom"
import { useSelector } from "react-redux"
const MobileBar = () => {
    const count = useSelector((state) => state.liked.songs.length)
    return (
        <header className="mobile-bar">
            <NavLink to="/" end>Home</NavLink>
            <NavLink
                to="/preferiti">
                Preferiti {count > 0 &&
                    <span className="badge-count">{count}</span>}</NavLink>
        </header>
    )
}

export default MobileBar