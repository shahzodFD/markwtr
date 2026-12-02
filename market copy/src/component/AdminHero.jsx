import React, { useEffect, useRef, useState } from 'react'
import { API } from '../utils/Url'
import { NavLink } from 'react-router-dom'

function AdminHero() {
    
    const[hero, setHero] = useState(null)
        useEffect(()=>{
            getHero()
        }, [])
        async function getHero() {
            let fetchData = await fetch(API+"/headers")
            let json = await fetchData.json();
            setHero(json.data[0])
        }

        let titlee = useRef()
        let imageLinkk = useRef()

        function updateHero(e) {
            e.preventDefault()

            let redy = {
                title: titlee.current.value,
                imageLink: imageLinkk.current.value
                }

                fetch(API+`/headers/66b59e7bf1aebf64ce6b0eb4`, {
                    method:"PUT",
                    headers:{
                        "Content-type":"application/json"
                    },
                    body:JSON.stringify(redy)
                })
            
        }
  return (
    <div className='adminhero'>

     
      <h1>ADMIN-HERO</h1>
     <h2> <NavLink to="/product">All Products</NavLink></h2>
     <h2> <NavLink to="/category">All Category</NavLink></h2>
      <form onSubmit={(e)=>updateHero(e)} className='form'>
        <input ref={titlee} type="text" defaultValue={hero?.title}/>
        <input ref={imageLinkk} type="text" defaultValue={hero?.imageLink} />
        <button type='submit'>Update</button>
      </form>
    </div>
  )
}

export default AdminHero
