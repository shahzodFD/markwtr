import React, { useEffect, useRef, useState } from 'react'
import '../style/category.css'
import { API } from '../utils/Url';
function Category() {
    const[cat, setCat] = useState(null)
    const[id, setId] = useState(null)
    const[selectedCat, setSelectedCat] = useState([])


   let cat_name = useRef()
   let upcat_name = useRef()
    async function createCat(e)  {
        e.preventDefault();
        let redy = {

            cat_name:cat_name.current.value,
        };

        await fetch(API+"/category", {
            method:"POST",
            headers:{
                "Content-type":"application/json"
            },
            body:JSON.stringify(redy)
        })
        
    }
    useEffect(()=>{
        getCat()
    }, [])
  async function getCat() {
    let fetchData = await fetch(API+"/category")
    let json = await fetchData.json()    
    setCat(json.data)


  }
  let updateForm = useRef()
  function openUpdateForm(e) {
        setId(e.target.id)
        updateForm.current.classList.add("show")
       
        let selectedCat = cat?.find((item)=>item._id===e.target.id)
       setSelectedCat(selectedCat)
  }
  
  
  async function updateCat(e) {
    e.preventDefault()
    let redy = {
        cat_name:upcat_name.current.value,
    }

    await fetch(API+"/category/"+id, {
        method:"PUT",
        headers:{
            "Content-type":"application/json"
        },
        body:JSON.stringify(redy)   
    })
    
    
  }


  async function deleteCat(e) {
   await fetch(API+"/category/"+e.target.id, {
    method:"DELETE"
   })

  

  }


  return (
    <div>
      <div className="category container">
        <div>
            <form onSubmit={(e)=>createCat(e)} className='form'>
                <h2>Create</h2>
                <input ref={cat_name} type="text" placeholder='name' />
                <button  type='submit'>Create</button>
            </form>
        </div>
        <div>
            <form onSubmit={(e)=>updateCat(e)} ref={updateForm} className='form updateForm'>
                <h2>Update</h2>
                <input ref={upcat_name} type="text" defaultValue={selectedCat?.cat_name} />
                <button type='submit'>Update</button>
            </form>
        </div>
      
        <div className='cat__grid'>
            {cat?.map((item)=>{
                return (
                    <div className="cat__card" key={item._id}>
                <h4>{item?.cat_name}</h4>
                <button onClick={(e)=>openUpdateForm(e)} id={item._id}>Update</button>
                <button onClick={(e)=>deleteCat(e)} id={item._id}>Delete</button>
            </div>
                )
            })}
            

        </div>
      </div>
    </div>
  )
}

export default Category
