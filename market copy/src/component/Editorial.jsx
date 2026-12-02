import React, { useEffect, useState } from 'react'
import '../style/editorial.css'
import { API } from '../utils/Url'

function Editorial() {
    const [editorial, setEditorial] = useState(null)
    useEffect(()=>{
        getData()
}, [])
 async function getData() {
    let fetchData = await fetch(API+"/editorial")
    let json = await fetchData.json()
    setEditorial(json.data[0])
 }
    
    
  return (
    <section className='editorial'>
        <div className="line1"></div>
        <div className="line2"></div>
        <div className="line3"></div>
        <div className="line4"></div>
      <div className="editorial__wrapper">
        <img src={editorial?.imageLink} alt="" />
     
      <div className="editorial__content">
        <h2>{editorial?.title}</h2>
        <p>{editorial?.description}</p>
        <button>Shop the collection</button>
      </div>
      </div>
    </section>
  )
}

export default Editorial
