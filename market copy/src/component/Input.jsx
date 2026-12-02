import React from 'react'
import '../style/input.css'

function Input() {
  return (
    <div className='input  '>
      <div className="d1">
      <h1>Sort by</h1>
      <select className='sel' >  
        <option >Select</option>
        <option >Uzuk</option>
        <option >Sirga</option>
        <option >Soat</option>
       </select>
      </div>
      <div className="d2">
      <h1>Collections</h1>
      <select className='sel' >  
        <option >Select</option>
        <option >Uzuk</option>
        <option >Sirga</option>
        <option >Soat</option>
       </select>
      </div>
      
    </div>
  )
}

export default Input
