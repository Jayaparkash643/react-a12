import React, { useEffect } from 'react'
import axios from 'axios'
const Axios = () => {
    const user = {
      username: "emilys",
      password: "emilyspass"
    };
    useEffect(() =>{
        const fetchData = async()=>{
            try{
                const data = await axios.post("https://dummyjson.com/auth/login",user);
                console.log(data)
            }catch(error){
                console.log(error)
            }
        }
        fetchData()
    },[])
  return (
    <div>Axios</div>
  )
}

export default Axios