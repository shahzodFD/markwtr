import React, { useRef, useState, useEffect } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { API } from '../utils/Url'

function RegisterPage() {

  const navigate = useNavigate()

  const[allUsers, setAllUsers] = useState(null)
  let userName = useRef()
  let userEmail = useRef()
  let userPsw = useRef()
  let userDate = useRef()
  useEffect(()=>{
    getAllUsers()
  }, [])
  async function getAllUsers() {
        let fetchUsers = await fetch(API+"/users")
         let json = await fetchUsers.json()
         setAllUsers(json.data)
    
  }




    async function handleSubmit(w) {
      w.preventDefault()
      let isExist = allUsers?.filter((item)=> item.email === userEmail.current.value)
      console.log(isExist);
      
      let redy = {
       username:userName.current.value,
        email: userEmail.current.value,
        password: userPsw.current.value,
        birth_date: userDate.current.value,
       
      };
      if(isExist.length ===0) {
        await fetch(API+"/users/register", {
          method: "POST",
          headers:{
            "Content-Type":"application/json",
          },
          body:JSON.stringify(redy),
          })
          alert("You are succesfuly registered😊")
          navigate("/")

      }else{
        alert("This email is alredy taken !")
      }

    }



 

 

  return (
    <div>
      <div className='login '>
        <h1>Registor</h1>
        <form className='form' onSubmit={(e) => handleSubmit(e)} >
          <input ref={userEmail} type='email' placeholder='email' />
          <input ref={userPsw} type='text' placeholder='password' />
          <input ref={userName} type='text' placeholder='User Name' />
          <input ref={userDate} type='date' placeholder='Birth Date' />

          <button type='submit'>Registor</button>
          <span>if you alredy registered ? <NavLink to="/">Login</NavLink></span>
        </form>

      </div>
    </div>
  )
}

export default RegisterPage
