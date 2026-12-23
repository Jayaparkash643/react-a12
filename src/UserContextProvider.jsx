import React from 'react'
import UserContext from './context/UserContext'

const UserContextProvider = ({children}) => {
    const userData = {
        name: "Mark",
        age: 43
    }
  return (
    <UserContext.Provider value = {userData}>
        {children}
    </UserContext.Provider>
  )
}

export default UserContextProvider