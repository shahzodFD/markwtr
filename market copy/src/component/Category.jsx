import React, { useState, useEffect } from 'react'
import '../style/cat.css'

function Category() {
    const [ category, setCategory] = useState(null)

    useEffect(() => {
        getCategory()
    }
    , [])


    async function getCategory(){
        let fetchData = await fetch('https://umar-aka-backend-2.onrender.com/category')
        let json = await fetchData.json()
        setCategory(json.data)
    
        
       
    }
  return (
    <div className='categor'>
       <button>ALL</button>
        {category?.map((item)=>{
            return(
                
                <h2>{item?.cat_name}</h2> 
            )
        })}
  
    </div>
  )
}

export default Category
