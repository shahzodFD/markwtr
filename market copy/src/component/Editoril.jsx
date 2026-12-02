import React, { useEffect, useState } from 'react'
import { API } from '../utils/Url'
import '../style/editoril.css'
function Editoril() {
  
    const[editoril, setEditoril] = useState(null)
    useEffect(() => {
       getEditoril()
      }, [])
 

    async function getEditoril() {
        let fetchData = await fetch(API+"/editoril")
        let json = await fetchData.json();
        setEditoril(json.data[0])
    }

  return (
    <div className='editoril' style={{backgroundImage: `url(${editoril?.imageLink })`}}>
      <div className="editoril__wrapper">
        <h2>{editoril?.description}</h2>
        <input className='ga' type="text" placeholder='Enter your Email' />
        
      </div>
      <button>Sign up</button>
    </div>
  )
}

export default Editoril
