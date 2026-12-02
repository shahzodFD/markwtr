import React, { useEffect, useState, useRef } from 'react'
import { API } from '../utils/Url'

function AdminEditoril() {
    const[editoril, setEditoril] = useState(null)
    useEffect(() => {
       getEditoril()
      }, [])
 

    async function getEditoril() {
        let fetchData = await fetch(API+"/editoril")
        let json = await fetchData.json();
        setEditoril(json.data[0])
    }

    let rasm = useRef()
    let info = useRef()


    async function handleSubmit(e) {
      e.preventDefault()
      let redy = {
        imageLink:rasm.current.value,
        description:info.current.value
      }

      await fetch(API+"/editoril/66a0d332d0be52c0e61a01b6", {
        method:"PUT",
        headers:{
          "Content-type":"application/json"
        },
        body:JSON.stringify(redy)
      })
    }


  return (
    <div className='adeditoril' >
        <h2>Admin-Editoril</h2>
      <form  className="form" onSubmit={(e)=>handleSubmit(e)} >
        <input ref={rasm} type="text" defaultValue={editoril?.imageLink} />
        <input ref={info} type="text" defaultValue={editoril?.description} />
        <button>Update</button>
      </form>
    </div>
  )
  // https://i.postimg.cc/VLGpK2Xd/Background-Image-1-3.png
}

export default AdminEditoril
