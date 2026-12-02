import React, { useEffect, useState } from 'react'
import '../style/plp.css'
import '../style/productfature.css'
import { useParams } from 'react-router-dom'
import { API } from '../utils/Url'
import LastContent from '../component/LastContent'


function PDPPAGE() {

let id =useParams()
const[pdp,setPdp]=useState(null)
    
        useEffect(()=>{
            getPdp()
        }, [])
   
        async function getPdp(){
            let fetchData = await fetch(API+"/products")
            let json = await fetchData.json()
            setPdp(json.data);
        }


        let selectedPdp=pdp?.find((item)=>item._id===id.productId)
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
    <main>
<div className="container">
<div className="wrapper__last">
  <div className="picture">
    <img src={selectedPdp?.imageLink} alt="" />
  </div>
  <div className="contentt">
<h2>{selectedPdp?.name}</h2>
<h4>{selectedPdp?.price}$</h4>
<select name="" id="">
        <option value="">Select size</option>
      </select>
      <button className='herobtn'>ADD TO CART</button>
      <p>{selectedPdp?.description}</p>
      <span>{selectedPdp?.count}</span>

  </div>
</div>




</div>
<LastContent/>





  
    <section className='proFeature'>
      <div className="container">
        <h2>You might also like</h2>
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



    </main>
  )
}

export default PDPPAGE
