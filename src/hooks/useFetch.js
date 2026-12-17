import { useEffect, useState } from "react";


function useFetch(url) {

const [data, setData] =useState(null);
const [isLoading, setIsLoading]= useState(true);
const [error, setError] = useState(null);

useEffect(() => {
 const loadData = async () => {
 setIsLoading(true);
 setError(null)
   try {
   const response = await fetch(url) 
   if (!response.ok) {
     throw new Error('Could not load events')
   }
    const data = await response.json();
    setData(data)
    console.log(data)
   } catch {
 setError('Could not load events')
   } finally {
     setIsLoading(false)
   }

 }
loadData()
}, [url])

return { data, isLoading, error}


}

export default useFetch