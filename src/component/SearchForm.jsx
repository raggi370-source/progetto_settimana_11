import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"

const SearchForm = () => {
  const [query, setQuery] = useState("")
  const navigate = useNavigate()

  useEffect(() => {
    const q = query.trim()
    if (!q) return

    const timer = setTimeout(() => {
      navigate(`/search?q=${encodeURIComponent(q)}`, {
        replace: window.location.pathname === "/search",
      })
    }, 200)

    return () => clearTimeout(timer)
  }, [query, navigate])

  const handleSubmit = (e) => {
    e.preventDefault()
    const q = query.trim()
    if (!q) return
    navigate(`/search?q=${encodeURIComponent(q)}`)
  }

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <input
        type="search"
        placeholder="Cosa vuoi ascoltare?"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button type="submit">GO</button>
    </form>
  )
}

export default SearchForm