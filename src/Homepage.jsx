import React,{useState}from 'react'
import Profile from './Profile'
import Login from './Login'

const Homepage = () => {
    const [login,setLogin] = useState(false)
  return (
    <div>
        <button onClick={() =>{
            setLogin(true)
        }}>Login</button>
        <button onClick={()=>{
            setLogin(false)
        }}>Logout</button>
        {login ? <Profile></Profile> : <Login></Login>}
    </div>
  )
}

export default Homepage