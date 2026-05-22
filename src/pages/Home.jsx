import { useEffect, useState } from 'react'
import SearchBar from '../components/SearchBar'
import CountryCard from '../components/CountryCard'

function Home() {
  const [query, setQuery] = useState('')
  const [countries, setCountries] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!query) {
      setCountries([])
      setError(null)
      setLoading(false)
      return
    }

    const controller = new AbortController()

    const timer = setTimeout(() => {
      setLoading(true)
      fetch(`https://restcountries.com/v3.1/name/${query}`, {
        signal: controller.signal,
      })
        .then((response) => {
          if (!response.ok) {
            throw new Error('No countries found.')
          }

          return response.json()
        })
        .then((data) => {
          setCountries(data)
          setError(null)
        })
        .catch(() => {
          if (controller.signal.aborted) {
            return
          }

          setCountries([])
          setError('No countries found.')
        })
        .finally(() => {
          if (!controller.signal.aborted) {
            setLoading(false)
          }
        })
    }, 400)

    return () => {
      controller.abort()
      clearTimeout(timer)
    }
  }, [query])

  return (
    <div className="home">
      <SearchBar query={query} onQueryChange={setQuery} />

      {loading ? (
        <p className="home__status">Loading...</p>
      ) : error ? (
        <p className="home__status home__status--error">{error}</p>
      ) : countries.length > 0 ? (
        <div className="cards-grid">
          {countries.map((country) => (
            <CountryCard key={country.cca3} country={country} />
          ))}
        </div>
      ) : query ? null : (
        <p className="home__status">Start searching to explore countries.</p>
      )}
    </div>
  )
}

export default Home