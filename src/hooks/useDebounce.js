import { useEffect, useState } from 'react'

// Custom hook #3: returns `value` only after the user stopped changing it for `delay` ms.
function useDebounce(value, delay = 300) {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])
  return debounced
}

export default useDebounce
