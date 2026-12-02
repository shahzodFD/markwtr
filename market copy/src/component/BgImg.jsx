import React, { useState, useEffect } from 'react'

function BgImg() {
    const [bgImage, setBgImage] = useState(null)

    useEffect(() => {
        getBg()
    }, [])

    async function getBg(){
        let fetchData = await fetch('https://umar-aka-backend-2.onrender.com/bgImage')
        let json = await fetchData.json()
        setBgImage(json.data[0])

    }

  return (
    <div className='bgimage' style={{backgroundImage: `url(${bgImage?.imageLink })`}}> 
      
    </div>
  )
}

export default BgImg