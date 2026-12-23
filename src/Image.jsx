import React,{useState} from 'react'
let img = [
  "https://image.api.playstation.com/vulcan/ap/rnd/202009/3021/B2aUYFC0qUAkNnjbTHRyhrg3.png",
  "https://fatcatcollectibles.in/cdn/shop/files/05b0b7032-101f-43cc-9b77-a95a092657d9.png?v=1769109884&width=2048",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6QAxAIAs4yVe9zrmcrve5Kfg5W8mb3-oyJ0pswVeZlbc5vnEWsFq1oxE&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQV5gCniXS0icb29TX6Y-77HA2428_jcTh-qEw35YifQ&s",
  "https://aiptcomics.com/wp-content/uploads/2026/03/81uBPJ6gYXL._SL1500_.jpg",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8r_7ggbBToW1GUXpp5BpAkPT821NC36mq_S6Mww9Lnw&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSicvSxpeR2h3ofK_U110YrcemSJthOaBfiek7bvjywjA&s=10"
];
const Image = () => {
  const[count,setCount]=useState(0)
  const Previous= () =>{
      if(count == 0){
        setCount(img.length - 1)
      }
      else{
        setCount(count -1)
      }
    }
    const Next=()=>{
      if (count == img.length -1 ) {
        setCount(0);
      } else {
        setCount(count + 1);
      }
    }
  return (
    <>
      <img src={img[count]} alt="Loading"></img>
      <button onClick={Previous}>Previous</button>
      <button onClick={Next}>Next</button>

      <div className="buttons">
        {images.map((image,ind)=>{
          return <button style={{
            width:`${indeex === ind ? 40 : 20}px`
          }} className={index === ind ? "active" : ''}
          onClick></button>
        })}

      </div>
    </>
  );
}

export default Image