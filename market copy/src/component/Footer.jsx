import React from 'react'
import '../style/footer.css'
import rasm from '../image/logo_dark.svg'
import ins from '../image/ins.svg'
import { NavLink } from 'react-router-dom'
function Footer() {
  return (
    <div className='footer'>
      <div className="footer__wrapper">
        <span>Shop all</span>
        <span>Rings</span>
        <span>Bracelets</span>
        <span>Earrings</span>
        <span>  Necklaces</span>
      </div>
      <div className="footer__content">
        <img src={rasm} alt="" />
        <div className="content">
          <h6>1234 Placeholder St. New York, NY</h6>
          <h6>Privacy Policy</h6>
          <h6>© 2022 D.Gregory</h6>
        </div>
      </div>
      <div className="footer__end">
        <h5>ARCHive</h5>
        <h5>ABout</h5>
        <h5>Contact</h5>
        <NavLink to="https://www.instagram.com/football_cr7_fan/"> <img src={ins} alt="" /></NavLink>
       
      </div>
    </div>
  )
}

export default Footer
