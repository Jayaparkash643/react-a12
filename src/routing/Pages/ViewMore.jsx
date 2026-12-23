import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const ViewMore = () => {
  const [product,setProducts] = useState({})
    const {id } = useParams();
    useEffect(()=>{
      const fetchData = async()=>{
        const res = await axios.get(`https://dummyjson.com/products/${id}`);
        console.log(res)
        setProducts(res.data)
      }
      fetchData()
    },[id])
  return (
    <div>
      <h1>ViewMore</h1>
      <h1>{id}</h1>
      <h1>{product.title}</h1>
    </div>
  );
}

export default ViewMore