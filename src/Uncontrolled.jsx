import axios from 'axios'
import React, { useRef, useState } from 'react'

const Uncontrolled = () => {
    const userRef = useRef("")
    const passRef = useRef("")
    const [loading, setLoading] = useState(false)

    const handleSubmit =async (e)=>{
        setLoading(true)
        e.preventDefault()
        console.log(userRef.current.value)
        console.log(passRef.current.value)

        const userData = {
            username:userRef.current.value,
            password:passRef.current.value
        }
        try{
            const response = await axios.post("https://dummyjson.com/auth/login",userData)
            console.log(response)
        } catch(error){
            console.log(error)
        }
        finally{
            setLoading(false)
        }
    }

    console.log("Rerendered")
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="username" ref={userRef}></input>
        <br></br>
        <input type="password" placeholder="password" ref={passRef}></input>
        <br></br>
        <button disabled={loading}>Login</button>
      </form>
    </div>
  );
}

export default Uncontrolled

