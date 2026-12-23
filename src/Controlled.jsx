import React, { useState } from 'react'

const Controlled = () => {
    const [username,setUsername] = useState('')
    const handleUsername = (e)=>{
        const data = e.target.value.toUpperCase().slice(0,11)
        console.log(data)
        setUsername(data)
    }
  return (
    <div>
        <input value={username} onChange={handleUsername} placeholder='Username' type="text"></input>
    </div>
  )
}

export default Controlled