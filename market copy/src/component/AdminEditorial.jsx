import React, { useEffect, useState, useRef } from 'react'
import { API } from '../utils/Url'

function AdminEditorial() {
    const [editorial, setEditorial] = useState(null)
    useEffect(()=>{
        getData()
}, [])
 async function getData() {
    let fetchData = await fetch(API+"/editorial")
    let json = await fetchData.json()
    setEditorial(json.data[0])
 }

 let rasm = useRef()
 let nomi = useRef()
 let info = useRef()

 async function handleSubmit(e) {
    e.preventDefault()
    let redy = {
        imageLink: rasm.current.value,
        title: nomi.current.value,
        description: info.current.value
    }
    await fetch(API+"/editorial/66a717a3b138ce1ab4f8d0e7", {
        method: 'PUT',
        headers: {
            'Content-Type':'application/json'
        },
        body: JSON.stringify(redy)
    })
 }

  return (
    <div className="admin__editorial">
        <h2>Admin-Editorial</h2>
      <form className="form" onSubmit={(e)=>handleSubmit(e)} >
        <input ref={rasm} type="text" defaultValue={editorial?.imageLink} />
        <input ref={nomi} type="text" defaultValue={editorial?.title} />
        <input ref={info} type="text" defaultValue={editorial?.description} />
        <button type='submit'>Update</button>
      </form>
    </div>
  )
}

export default AdminEditorial
