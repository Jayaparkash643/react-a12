// import { Component } from "react";

// export default class Child extends Component{
//     render(){
//         console.log(this.props)
//         return(
//             <div>
//                 <h1>This is child component</h1>
//                 <h1>{this.props.data}</h1>
//                 <h1>{this.props.age}</h1>
//             </div>
//         )
//     }
// }


// import React, { Component } from 'react'

// export default class Child extends Component {
//   render() {
//     return (
//       <>
//       <h1>This is Child Component</h1>
//       <p>this.props.data</p>
//       </>
//     )
//   }
// }

// import React from 'react'

// const Child = (props) => {
//     console.log(props)
//   return (
//     <div>
//         <h1>{props.data}</h1>
//         <h1>{props.name}</h1>
//     </div>
//   )
// }

// export default Child

// import React from 'react'

// const Child = (props) => {
//   return (
//     <div>
//       <h1>Hello</h1>
//       <h1>{props.name}</h1>
//       {props.children[1]}
//     </div>
//   );
// }

// export default Child

import React from 'react'

const Child = ({name="Guest", age="N/A"}) => {
    console.log(name,age)
  return (
    <div>
        <h1>{name}</h1>
        <h1>{age}</h1>
    </div>
  )
}

export default Child
