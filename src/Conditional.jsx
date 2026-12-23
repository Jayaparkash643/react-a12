import React from 'react'

const Conditional = () => {
    const isLoggedIn = true;
    // const role ="";
    const isPremium = false;

    let name = "Ajay" // undefined // null
    const username = name ?? "Guest";

    return <div>
        {isLoggedIn ? <h1>Welcome {username}</h1> : <h1>Please Login</h1>}
        {isPremium && <h1>Your are Premium</h1>}
        {isPremium || <h1>You are not a Premium user</h1>}
    </div>

    // return isLoggedIn? <h1>Welcome, User</h1> : <h1>Please Login</h1>

    // switch(role){
    //     case "ADMIN":return <h1>Welcome, Admin</h1>
    //     case "USER":return <h1>Welcome, User</h1>
    //     case "MANAGER":return <h1>Welcome, Manager</h1>
    //     default:return <h1>Welcome, Guest</h1>

        // if(isLoggedIn){
        //     return <h1>Welcome User</h1>
        // }
        // return <h1>Please Login</h1>
    // }
}

export default Conditional