import React, { useRef } from 'react'
import light from '../image/logo_light.svg'
import dark from '../image/logo_dark.svg'
import { NavLink, useLocation, useParams } from 'react-router-dom'
import '../style/Header.css'

function Header() {
  let userid = useParams()
  let location = useLocation()
  let user = JSON.parse(localStorage.getItem("user"))
  let modal = useRef()
  let content= useRef()

  function openModal() {
    modal.current.classList.add("show") 
    content.current.classList.add("open")
  }
  function closeModal() {
    modal.current.classList.remove("show")
    content.current.classList.remove("open")
  }

  return (
    <header className={location.pathname === `/user/${userid.userID}` ? "header" : "main__header"}>
      <div className="header__wrapper">
        <ul className='header__list'>
          
          <NavLink to="/pdp"> <li >PLP</li>  </NavLink>
          <li>About</li>
          <li>SHOP</li>
          <li>SHOP</li>
        </ul>
        <NavLink to={`/user/${userid.userID}`}>
          <img src={location.pathname === `/user/${userid.userID}` ? light : dark} alt="Logo" />
        </NavLink>
        <h4 className='header__user'>Welcome {user?.username}</h4>
        <div onClick={openModal} className="burger">
          <img src="https://cdn-icons-png.flaticon.com/512/561/561184.png" alt="Menu" />
        </div>
      </div>

      <div ref={modal} className="modal">
       
      </div>
      <div className="modal__content" ref={content}>
      <div onClick={closeModal} className="close">
          <img width={50} src="https://static.thenounproject.com/png/659815-200.png" alt="Close" />
        </div>
        <ul onClick={closeModal}>
        <NavLink to="/pdp">  <li>SHOP</li>     </NavLink>
          <li>About</li>
          <li> SHOP</li>
          <li>SHOP</li>
          <li to={`/user/${userid.userID}`}> Home</li>
        </ul>
      </div>
    </header>
  )
}

export default Header