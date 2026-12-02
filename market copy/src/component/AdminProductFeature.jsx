import React, { useEffect, useRef, useState } from 'react'
import { API } from '../utils/Url'

function AdminProductFeature() {
    let title1 = useRef()

     const [pros, setPros] = useState(null)
     const [pros1, setPros1] = useState(null)
        useEffect(()=>{
            getPros()
            getProsFeature()
        }, [])
    
        async function getPros() {
            let fetchData = await fetch(API+"/products")
            let json = await fetchData.json()
            setPros(json.data)
            
        }
    
        async function getProsFeature() {
          
            let fetchData = await fetch(API+"/product-features")
            let json = await fetchData.json()
            setPros1(json.data[0])
            
                                                        }

        function selectPro (e) {
            e.target.classList.add("tanla")
        }
     
        async function  updateForm(e) {
            e.preventDefault()
            let allTanlaPros = document.querySelectorAll(".tanla")
          
            let ids = []
            allTanlaPros.forEach((item)=>{
                ids.push(item.id);
            
           })
            
            let redy = {
                title:title1.current.value,
                product_ref_id:ids,
            };

            await fetch (API+"/product-features/669795e9be42387d8060942d", {
                method:"PUT",
                headers: {
                    "Content-type":"application/json"
                },
                body:JSON.stringify(redy)
            })
            
        }

  return (
    <div className='ads container'>
      <form className='formm' onSubmit={(e)=>updateForm(e)}>
        <input ref={title1} defaultValue={pros1?.title} type="text" placeholder='title' />
       
        <div className="wrapper">
            {pros?.map((item)=>{
                return (
                    <div  onClick={(e)=>selectPro(e)} className="PROcard" id={item._id} key={item._id}>
                        <h4>{item.name}</h4>
                    </div>
                )
            })}
           
        </div>
        <button className='l' type='Submit'>Update</button>
        </form>
    </div>
  )
}

export default AdminProductFeature
