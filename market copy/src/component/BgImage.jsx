import React, { useEffect, useState } from 'react'
import { API } from '../utils/Url'
import '../style/bgimage.css'

function BgImage() {
  const[bg, setBg] = useState(null)

    useEffect(()=>{
     getBg()
    }, [])

    async function getBg() {
        let fetchData = await fetch(API+"/bgImage")
        let json = await fetchData.json();
        setBg(json.data[0])
    }
    
  return (
    <section className='bgimage' style={{backgroundImage: `url(${bg?.imageLink })`}}>
    
    </section>
  )
//   https://i.postimg.cc/yN6QNX2z/Background-Image-1-2-1.png
}

export default BgImage
