import React, { useState,useRef } from 'react'

const Ref = () => {
    const ref = useRef(10)
    const [state, setState] = useState(true)
    let a = 10

    const handleChange=()=>{
        ref.current = "Hello";
    }
    const handleState =()=>{
        setState(!state)
    }

    const handleNormal =()=>{
        a ="Byeeee"
    }

    console.log(ref)
    console.log(a)


  return (
    <div>
      <button onClick={handleState}>handleState</button>
      <button onClick={handleNormal}>handleNormal</button>
      <button onClick={handleChange}>handleChange</button>
    </div>
  );
}

export default Ref