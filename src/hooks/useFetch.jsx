import axios from 'axios';
import React, { useEffect, useState } from 'react'

const useFetch = () => {
    const [data,setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(" ");
    useEffect(()=>{
        const fetchData = async()=>{
            try{
                const data =await axios.get(url)
                setData(data.data)
            } catch (error) {
                setError(error.message)
            }
            finally{
                setLoading(false)
            }
        }
        fetchData()
    },[data])
  return {
    data: data,
    loading: loading,
    error: error,
  };
}

export default useFetch