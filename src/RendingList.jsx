import React from 'react'

const RendingList = () => {
    const fruits = ["Kandaroli","Thayolli","holi","Gounderyoli"]
  return (
    <div>
        <ul>
            {fruits.map((fruits,index) =>{
                return<li key={index}>{fruits}</li>
            })}
        </ul>
    </div>
  )
}

export default RendingList