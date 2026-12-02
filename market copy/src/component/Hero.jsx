import React, { useEffect, useState } from 'react'
import { API } from '../utils/Url'
import '../style/hero.css'
import { NavLink } from 'react-router-dom'

function Hero() {
    const[hero, setHero] = useState(null)
    useEffect(()=>{
        getHero()
    }, [])
    async function getHero() {
        let fetchData = await fetch(API+"/headers")
        let json = await fetchData.json();
        setHero(json.data[0])
    }
   
  return (
    <section className='hero' style={{backgroundImage:`url(${hero?.imageLink})`}}>
      <h1>{hero?.title}</h1>
      <NavLink to='/pdp'><button>Shop Collection</button></NavLink>
      
    </section>
  )
}

export default Hero
