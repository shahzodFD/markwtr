import React, { useEffect, useRef, useState } from 'react'
import '../style/products.css'
import { API } from '../utils/Url'

function ProductPage() {

  const[cat, seCat] = useState(null)
  const[pro, setPro] = useState(null)
  const[proId, setProId] = useState("")
  const[selectedPro, setSelectedPro] = useState("")

 useEffect(()=>{
  getCat()
  getPro()
 },[])
    async function getCat() {
      let fetchCat = await fetch(API+"/category")
      let json = await fetchCat.json()
      seCat(json.data)
      
    }
    async function getPro() {
      let fetchCat = await fetch(API+"/products")
      let json = await fetchCat.json()
      setPro(json.data)
      
    }
let nomi = useRef()
let miqdor = useRef()
let rasm = useRef()
let narx = useRef()
let info = useRef()
let detail = useRef()
let cat_id = useRef()
let upnomi = useRef()
let upmiqdor = useRef()
let uprasm = useRef()
let upnarx = useRef()
let upinfo = useRef()
let updetail = useRef()
let upcat_id = useRef()
let upform = useRef()
    async function createProduct(e) {
      e.preventDefault(e)
      let redy = {
        
      name: nomi.current.value,
      count: miqdor.current.value,
      imageLink: rasm.current.value,
      price: narx.current.value,
      size: [],
      description: info.current.value,
      details: detail.current.value,
      shipping: "ok",
      cat_ref_id: [cat_id.current.value]

      };
      await fetch(API+"/products",{
        method:"POST",
        headers:{
          "Content-type":"application/json"
        },
        body:JSON.stringify(redy)
      })
      
    }
    async function updateProduct(e) {
      e.preventDefault(e)
      let redy = {
        
      name: upnomi.current.value,
      count: upmiqdor.current.value,
      imageLink: uprasm.current.value,
      price: upnarx.current.value,
      size: [],
      description: upinfo.current.value,
      details: updetail.current.value,
      shipping: "ok",
      cat_ref_id: [upcat_id.current.value]

      };
      await fetch(API+"/products/"+proId,{
        method:"PUT",
        headers:{
          "Content-type":"application/json"
        },
        body:JSON.stringify(redy)
      })
      
    }

    

    function openProUpdateform(e) {
     setProId(e.target.id)
     upform.current.classList.add("oopeen")

     let selectedPro1 = pro?.find((item)=>item._id ===e.target.id)
     setSelectedPro(selectedPro1)
    }

  return (
    <div className='product'>
      <div className="container">
        <div className="product__grid">
            <div>
            
                <form onSubmit={(e)=>createProduct(e)} className='form'>
                <h2>Create</h2>
                    <input ref={nomi} type="text" placeholder='name'/>
                    <input ref={miqdor} type="number" placeholder='count' />
                    <input ref={rasm} type="text" placeholder='imageLink' />
                    <input ref={narx} type="number" placeholder='price' />
                    <input ref={info} type="text" placeholder='Description' />
                    <input ref={detail} type="text" placeholder='Details' />
                    <select ref={cat_id} >
                      {cat?.map ((item)=>{
                        return(
                          <option key={item._id} value={item._id}>{item.cat_name}</option>
                        )
                      })}
                        
                    </select>
                    <button type='submit'>Create</button>
                </form>
            </div>
            <div>
            

            
                <form ref={upform} onSubmit={(e) => updateProduct(e)} className='form updateform'>
                <h2>Update</h2>
                    <input ref={upnomi} type="text" defaultValue={selectedPro?.name} />
                    <input ref={upmiqdor} type="number" defaultValue={selectedPro?.count} />
                    <input ref={uprasm} type="text" defaultValue={selectedPro?.imageLink} />
                    <input ref={upnarx} type="number" defaultValue={selectedPro?.price} />
                    <input ref={upinfo} type="text" defaultValue={selectedPro?.description} />
                    <input ref={updetail} type="text" defaultValue={selectedPro?.details} />
                    <select ref={upcat_id} >
                      {cat?.map ((item)=>{
                        return(
                          <option key={item._id} value={item._id}>{item?.cat_name}</option>
                        )
                      })}
                        
                    </select>
                    <button type='submit'>Update</button>
                </form>
               
            </div>
           
            <div className='product__wrapper'>
              {pro?.map((item) => {
                return (
                  <div className="cardd" key={item._id}>
                    <img width={70} src={item.imageLink} alt="" />
                    <h4>{item.name}</h4>
                 <button onClick={(e)=>openProUpdateform(e)} id={item._id}>Update</button>
                 <button>Delete</button>
                </div>
                )
              })}
               
                
            </div>
        </div>
      </div>
    </div>
  )
}

export default ProductPage
