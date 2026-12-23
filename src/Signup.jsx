import React, { useState } from "react";

const Signup = () => {
    const [password,setpassword] = useState('')
        const handlePassword = (e) => {
          const data = e.target.value;
          setpassword(data);
        }; 

        const validation ={
            uppercase:/[A-Z]/.test(password),
            lowercase: /[a-z]/.test(password),
            special:/[!@#$%&*()^]/.test(password),
            numeric:/[0-9]/.test(password),
            pass_length: password.length >= 5,
        };
        const {uppercase,lowercase,special,numeric,pass_length} = validation;

        console.log(validation)
  return (
    <div>
      <input
        onChange={handlePassword}
        type="password"
        placeholder="Password"
      ></input><br></br>
      <ul>
        <li style={{
            color:uppercase ? "green" : "red",
        }}>Atleast one uppercase</li>

        <li style={{
            color:lowercase ? "green" : "red",
        }}>Atleast one lowercase</li>

        <li style={{
            color:special ? "green" : "red",
        }}>Atleast one special</li>

        <li style={{
            color:numeric ? "green" : "red",
        }}> Atleast one numeric</li>

        <li style={{
            color:pass_length ? "green" : "red",
        }}> Atleast one pass_length</li>

      </ul>
    </div>
  );
}

export default Signup