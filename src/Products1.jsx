import React, { useEffect , useState} from 'react'

const Products1 = () => {
    const[products, setProducts] = useState([]);
    const [loading,setLoading] = useState(true)
    useEffect(() =>{
        const fetchData = async()=>{
            try{
                const response = await fetch("https://dummyjson.com/products");
                const data = await response.json();
                
                setTimeout(()=>{
                    setProducts(data.products);
                    setLoading(false)
                },2000)
            }catch(error) {
                console.log(error);
            }
        };
        fetchData()
    },[])
    console.log(products)

    if(loading){
        return<h1>Loadinggggg</h1>
    }


  return (
    <div>
        <h1>This is Product Page</h1>
        {products.map((product)=>{
            return<div>
                <img src={product.thumbnail}></img>
                <h1>{product.title}</h1>
            </div>
        })}
    </div>
  )
}

export default Products1