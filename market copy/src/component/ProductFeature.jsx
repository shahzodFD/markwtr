import React, { useEffect, useState } from 'react'
import '../style/productfature.css'


import { API } from '../utils/Url'
function ProductFeature() {
    const [pros, setPros] = useState(null)
    useEffect(()=>{
        getPros()
    })

    async function getPros() {
        let fetchData = await fetch(API+"/product-features")
        let json = await fetchData.json()
        setPros(json.data[0])
        
    }


  return (
    <section className='proFeature'>
      <div className="container">
        <h2>{pros?.title}</h2>
        <div className="proFeature__wrapper">
            {pros?.product_ref_id?.map((item)=>{
                return (
         <div className="proFeature__card" key={item._id}>
                   <img src={item.imageLink} alt="" />
                   <h4>{item.name}</h4>
                   <h5>{item.price}</h5>
                   <span>New collection</span>
         </div>
                )
            })}
        
        </div>
      </div>
    </section>
  )
}

export default ProductFeature
