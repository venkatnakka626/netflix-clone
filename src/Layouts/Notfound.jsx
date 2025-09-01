import React from 'react'
import { NavLink } from 'react-router-dom'
const Notfound = () => {
  return (
    <>
  <div className='flex flex-col justify-center items-center  '>
    <div className='my-[190px]'>
      <h1>404 internet error</h1>
    <p className='my-9'>if you want to go back click below button</p>
    <NavLink to='/home' className='bg-indigo-900 p-3 rounded-xl' > home</NavLink>
    </div>
  </div>
    </>
  )
}

export default Notfound