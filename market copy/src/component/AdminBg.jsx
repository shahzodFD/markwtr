import React, { useEffect, useRef, useState } from 'react'
import { API } from '../utils/Url'

function AdminBg() {
  const[bg, setBg] = useState(null)
  
      useEffect(()=>{
       getBg()
     
      }, [])
  
      async function getBg() {
          let fetchData = await fetch(API+"/bgImage")
          let json = await fetchData.json();
          setBg(json.data[0])
      }
      let tayor = useRef()

      
      async function updateBg(e) { 
        e.preventDefault()
        let redy = {
          imageLink:tayor.current.value
        }
     await fetch(API+"/bgImage/66bdbe84933d46c685ca13d4", {
        method: 'PUT',
        headers: {
          'Content-Type':'application/json'
        },
        body:JSON.stringify(redy)
      })
     
      }
     
      
   
        
        
      

  return (
    <div className='bgimag'>
      <h1>Admin-BGimage</h1>
      <form onSubmit={(e)=>updateBg(e)} className='form' >
        <input ref={tayor} type="text" defaultValue={bg?.imageLink} />
        <button>Update</button>
      </form>
    </div>
  )
}

export default AdminBg
