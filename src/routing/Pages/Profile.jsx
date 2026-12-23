import React from 'react'

const Profile = () => {
    const isLoggedIn = true

    if(!isLoggedIn){
        return <Navigate to={'/login'}/>
    }
  return (
    <div>Profile</div>
  )
}

export default Profile