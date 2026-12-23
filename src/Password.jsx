import React,{useState} from 'react'

const Password = () => {
    const [show,setShow] = useState(false)
    const handleClick = () =>{
        setShow(!show)
    }
  return (
    <div>
      <input type={show ? "text" : "password"}></input>
      <button onClick={handleClick}>
        {show ? (
          <i class="fa-solid fa-face-rolling-eyes"></i>
        ) : (
          <i class="fa-regular fa-face-rolling-eyes"></i>
        )}
      </button>
    </div>
  );
}

export default Password