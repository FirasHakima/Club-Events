import { useCallback, useEffect, useState } from 'react'

// Custom hook #1: runs an async "fetcher" (a service call) and exposes data / loading / error / refetch.
// The fetcher must be stable (module-level service function or useCallback) and receives an AbortSignal.
function useFetch(fetcher) {
  const [data, setData] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)
  const [version, setVersion] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    fetcher(controller.signal)
      .then((result) => {
        setData(result)
        setError(null)
      })
      .catch((err) => {
        if (err.name !== 'AbortError') setError('Could not load data. Is the API running on port 3001?')
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false)
      })
    return () => controller.abort() // cleanup: cancel the request when the component unmounts or inputs change
  }, [fetcher, version])

  const refetch = useCallback(() => setVersion((v) => v + 1), [])

  return { data, isLoading, error, refetch }
}

export default useFetch
