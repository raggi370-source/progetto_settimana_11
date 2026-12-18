import { NavLink } from "react-router-dom"

const MobileBar = () => {
  return (
    <header className="mobile-bar">
      <NavLink to="/" end>Home</NavLink>
      <NavLink to="/preferiti">Preferiti</NavLink>
    </header>
  )
}

export default MobileBar