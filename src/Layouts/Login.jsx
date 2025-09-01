import React from 'react'
import { NavLink } from 'react-router-dom'
import {useState} from 'react';
const Login = () => {

    const [create,setCreate]=useState(true)
    function sign()
    {
        setCreate((prev)=> !prev)
        
    }

    

  return (
  <>
  
    <div className="h-screen w-screen bg-[url('/src/assets/background_banner.jpg')] bg-cover bg-center ">
    
        <div className='flex justify-center items-center py-[100px]'>
            <div className='w-[400px] h-[400px]'>
            <div className=' bg-white  text-black p-5  shadow-[0_0_20px_19px_black]
             rounded-lg  flex flex-col '>
                <h1 className='ml-[140px] font-bold text-4xl'>{create ? 'Login':'Sign In'}</h1>
                   {!create && (<><p className='mx-6 my-4'>Enter Name:</p>  
  <input placeholder='enter name' type='text' className='bg-gray-200 p-2 pl-6 mx-4 rounded-2xl '/>
  </>)}
        <p className='mx-6 my-4'>Enter Email:</p>  
  <input placeholder='enter name' type='email' className='bg-gray-200 p-2 pl-6 mx-4 rounded-2xl '/>
   <p className='mx-6 my-4'> Enter Password:  </p>
  <input placeholder='enter password' type='password' className='bg-gray-200 p-2 pl-6 mx-4 rounded-2xl '/>
  
  <NavLink to='/home'className='bg-red-600 p-2 rounded my-4   w-[270px] ml-9 pl-[120px] text-xl text-white'>
  {!create?'Sign in':'Login'}</NavLink>
  <p className='mx-[120px] underline'>forgot password</p>
  <p>if you don't have account?<button onClick={()=>sign()} className='underline text-blue-500 hover:text-red-500'>{create?'create new account':'Login'} </button></p>
  </div>
  </div>

  </div>
 
</div>

  </>
  )
}

export default Login