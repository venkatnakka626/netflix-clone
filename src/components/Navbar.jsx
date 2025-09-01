import React, { useState } from 'react'
import logo from '../assets/logo.png';
import search_icon from '../assets/search_icon.svg'
import bell_icon from '../assets/bell_icon.svg'
import profile_img from '../assets/profile_img.png'
import cart_icon from '../assets/caret_icon.svg'
import {NavLink, useNavigate}  from 'react-router-dom';


const Navbar = () => {
    const list=['Home','TV shows','Movies','News & Popular','My List','Browse by Language']

    const Act=({isActive})=>
    {
       return isActive ? 'bg-zinc-400 rounded p-2':'' 
    }
    const [open,setOpen] =useState(true);
    
    const op=()=>
    {
      setOpen(prev=>!prev)
    }

    const navi=useNavigate();
    const delay=()=>
    {setLoad(true);
        setTimeout(() => {
          
          navi('/movie')
        }, 1000); // 700ms delay
  };
  const [load,setLoad]=useState(true);
 
    
  return (
    <>
   <div className='flex m-8  fixed'>
     <img src={logo}  className='w-28 mr-[130px] '/>
      <div className='text-white'>
         <NavLink to='/details' className='btn p-2 rounded-lg  '>
         <button onClick={()=>op()}>{open?'@':'*'}</button></NavLink>
        </div>
       <ul className='hidden md:flex gap-9 text-white w-[800px] ' >
       
         
            <NavLink to='/home' className={Act}  ><p className={'text-sm hover:text-xl hover:transition-all ease-in-out duration-700 '}>Home</p></NavLink>
            <NavLink to='' className={'text-sm hover:text-xl hover:transition-all ease-in-out duration-700 '}>TV shows</NavLink>
             <NavLink  className={'text-sm hover:text-xl hover:transition-all ease-in-out duration-700'}>
            <button onClick={delay}>Movies</button></NavLink>
           
            <NavLink to='' className={'text-sm hover:text-xl hover:transition-all ease-in-out duration-700 '}>News and Popular </NavLink>
            <NavLink to='' className={'text-sm hover:text-xl hover:transition-all ease-in-out duration-700 '}>My List</NavLink>
            <NavLink to='' className={'text-sm hover:text-xl hover:transition-all ease-in-out duration-700 '}>Browse BY Language</NavLink>
            <NavLink to='/not' className={Act} ><p  className={'text-sm hover:text-lg hover:transition-all ease-in-out duration-700 '}>error</p></NavLink>
        
        </ul>
      <div className='hidden md:flex gap-6 ml-[50px]'>
        
        
        <div className='flex gap-2'>
            <img src={search_icon} className='w-[20px]'/>
        <input placeholder='enter...' className='bg-gray-600 p-2 w-[60px] rounded-lg h-[20px] mt-1' /></div>
        <img src={bell_icon} className='w-[20px]'/>
       <div className=" group inline-block">
    <NavLink to='/Login'><img
    src={profile_img}
    className="w-[20px]"
    alt="Profile"
  />
  </NavLink>

<a    className="underline absolute
     hidden group-hover:block bg-gray-800 text-white text-sm p-7 py-1 rounded-md mt-2 w-[120px]">
  
    Sign out
</a>
  
</div>

        <img  src={cart_icon} className='w-[10px] mt-0'/>
       </div>
     
   </div>
    </>
  )
}

export default Navbar