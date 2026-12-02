import React, { useEffect, useRef, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { API } from '../utils/Url'
import { ADMIN_INFO } from '../utils/Admin'

function Login() {
  
  let navigate = useNavigate()


      const[allUsers, setAllUsers] = useState(null)
    let userEmail = useRef()
    let Psw = useRef()
   useEffect(()=>{
      getAllUsers()
    }, [])
    async function getAllUsers() {
          let fetchUsers = await fetch(API+"/users")
           let json = await fetchUsers.json()
           setAllUsers(json.data)
      
    }

    function handleSubmit(w) {
      w.preventDefault()

      let findedUser = allUsers?.filter((item)=>item.email ===userEmail.current.value)
      if(userEmail.current.value ===ADMIN_INFO.email && Psw.current.value ===ADMIN_INFO.password) {
        navigate(`/admin/${ADMIN_INFO.id}`)
      }else{
        if(findedUser?.length===0) {
          alert("Email is wrong ❌")
        }else{
          if(findedUser[0].password ===Psw.current.value) {
            localStorage.setItem("user", JSON.stringify(findedUser[0]))
            navigate(`/user/${findedUser[0]._id}`)
          }else{
            alert(" Password is wrong ❌")
          }
        }

      }
     
      
    }

  return (
    <div className='login '>
      <h1>Login</h1>
      <form onSubmit={(e)=>handleSubmit(e)} className='form ' >
        <input ref={userEmail} type='email'  placeholder='email' />
        <input ref={Psw} type='text'  placeholder='password' />
        <button type='submit'>Login</button>
        <span>Do you an account ? <NavLink to="/register">Register</NavLink></span>
      </form>
      
    </div>
  )
}

export default Login
