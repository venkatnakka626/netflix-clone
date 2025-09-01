import React from 'react'
import Home from '../pages/Home'
import {NavLink} from 'react-router-dom'
const Details = () => {

    
    const Act=({isActive})=>
    {
       return isActive ? 'bg-zinc-400 rounded p-2':'' 
    }

  return (
    <>
    <div className='relative'>
    <div className='blur-sm'>
        <Home />
     
    </div>
       <div className='absolute top-[90px] flex flex-col justify-evenly items-center ml-[300px] h-[900px] w-[200px] '>
          <NavLink to='/home' className={Act}  ><p className={'text-sm hover:text-5xl hover:transition-all ease-in-out duration-700 '}>Home</p></NavLink>
            <NavLink to='' className={'text-sm hover:text-5xl hover:transition-all ease-in-out duration-700 my-9 '}>TV shows</NavLink>
            <NavLink to='' className={'text-sm hover:text-5xl hover:transition-all ease-in-out duration-700 my-9'}>Movies</NavLink>
            <NavLink to='' className={'text-sm hover:text-xl hover:transition-all ease-in-out duration-700 my-9'}>News and Popular </NavLink>
            <NavLink to='' className={'text-sm hover:text-5xl hover:transition-all ease-in-out duration-700 my-9'}>My List</NavLink>
            <NavLink to='' className={'text-sm hover:text-xl hover:transition-all ease-in-out duration-700 my-9'}>Browse BY Language</NavLink>
           <NavLink to='/not' className={Act} ><p  className={'text-sm hover:text-5xl hover:transition-all ease-in-out duration-700 '}>error</p></NavLink>
    </div>
    </div>
    </>
  )
}

export default Details