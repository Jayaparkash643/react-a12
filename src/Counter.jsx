// import React, { Component } from 'react'

// export default class Counter extends Component {
//     constructor(){
//         super()
//         this.state={
//             count:0
//         }
//     }
//   render() {
//     let count = 0
//     let handleIncrement = () =>{
//         count = count + 1
//         // this.state.count = this.state.count + 1
//         this.setState({
//           count: this.state.count + 1,
//         });
//     }
//      let handleDecrement = () =>{
//         count = count = -1
//         if(this.state.count > 0){
//             this.setState({
//               count: (this.state.count  -1-),
//             });
//         // }else{
//         //     this.setState({
//         //       count: (this.state.count - 1),
//         //     });
//         }
//      }

//      let handleReset = ()=>{
//         count = count = 0
//         this.setState({
//           count: this.state.count = 0 ,
//         });
//      }
//     return (
//       <div>
//         <h1>Normal variable:{count}</h1>
//         <h1>State Variable:{this.state.count}</h1>
//         <button onClick={handleDecrement}>Decrement</button>
//         <button onClick={handleIncrement}>Increment</button>
//         <button onClick={handleReset}>Reset</button>
//       </div>
//     );
//   }
// }


