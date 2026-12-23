// import { Component } from "react";
// import Child from './Child'
// export default class Parent extends Component{
//     render(){
//         const message = "Hello from parent Component"
//         return (
//             <Child data ={message} age={21}/>
//         )
//     }
// }

// import React, { Component } from 'react'
// import Child from './Child'

// export default class Parents extends Component {
//   render() {
//     return (
//       <Child name={"Mark"} data={"Welcome to react"}></Child>
//     )
//   }
// }

// import React from 'react'
// import Child from './Child'
// const Parents = () => {
//   return (
//     <Child name={"Mark"}>
//         <h1>This is a children prop from the parent component</h1>
//         <b>This is bold</b>
//     </Child>
    
//   )
// }

// export default Parents

import React from 'react'
import Child from './Child'

const Parents = () => {
  return (
    <>
      <Child name={"Mark"} age={454}></Child>
    </>
  );
}

export default Parents