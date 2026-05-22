import { useEffect, useState } from 'react'

function useCountry(code) {
  const [country, setCountry] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!code) {
      setCountry(null)
      setError(null)
      setLoading(false)
      return
    }

    const controller = new AbortController()

    setLoading(true)
    setError(null)

    fetch(`https://restcountries.com/v3.1/alpha/${code}`, {
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error('Country not found.')
        }

        return response.json()
      })
      .then((data) => {
        setCountry(data[0] ?? null)
      })
      .catch((fetchError) => {
        if (controller.signal.aborted) {
          return
        }

        setCountry(null)
        setError(fetchError.message || 'Country not found.')
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      })

    return () => {
      controller.abort()
    }
  }, [code])

  return { country, loading, error }
}

export default useCountry