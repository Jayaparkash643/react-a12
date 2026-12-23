import React, { useEffect , useState} from 'react'

const Products2 = () => {
    const[products, setProducts] = useState([]);
    const [loading,setLoading] = useState(true)
    const [error, setError] = useState("");
    useEffect(() =>{
        const fetchData = async()=>{
            try{
                const response = await fetch("https://dummyjson.com/products");
                const data = await response.json();
                
                setTimeout(()=>{
                    setProducts(data.products);
                    setLoading(false)
                    setError("")
                },2000)
            }catch(error) {
                setError("Something went wrong..")
            }
            finally{
                setLoading(false)
            }
        };
        fetchData()
    },[])
    console.log(products)
    console.log(loading)
    console.log(error)

    if(loading){
        return<h1>Loadinggggg</h1>
    }

    if(error){
        return <h1>{error}</h1>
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

export default Products2