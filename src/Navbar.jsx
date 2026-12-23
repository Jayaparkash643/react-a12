import React from 'react'
import UserContext from './context/UserContext'

const Navbar = () => {
    const data = UserContext(UserContext)
  return (
    <div>
        <h1>Navbar : {data.name}</h1>
    </div>
  )
}

export default Navbar