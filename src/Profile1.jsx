import React, { useContext } from 'react'
import UserContext from './context/UserContext'

const Profile1 = () => {
    const data = useContext(UserContext)
  return (
    <div>Profile1</div>
  )
}

export default Profile1