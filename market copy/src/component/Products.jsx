import React, { useEffect, useState } from 'react'
import '../style/product.css'
import { NavLink } from 'react-router-dom'
import { API } from '../utils/Url'


function Products() {

    const [products, setProducts] = useState(null)
    useEffect(() => {
        getProducts()
    }, [])


    async function getProducts() {
        let fetchData = await fetch(API+"/products")
        let json = await fetchData.json()
        setProducts(json.data)
    }
  return (
    <div className='products'>
        <div className="pr">
        {products?.map((item)=>{
            return(
                <NavLink to={`/pdp/${item._id}`} className="pcard" key={item._id}>
                    <img src={item?.imageLink} alt="" />
                    <div className="a">
                        <h4>{item?.name}</h4>
                
                    <h5>{item?.price}</h5>
                    <span>New collection</span>
                    </div>
                   
                </NavLink >
                
            )
        })}
        <div className="x"></div>
        <div className="y"></div>
        </div>
       
      
    </div>
  )
}

export default Products
