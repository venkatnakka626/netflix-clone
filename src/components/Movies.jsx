import React from 'react'

const Movies = () => {
  return (
    <>
    <div>Movies</div> 
     <span className='relative inline-flex ml-[500px]'>
        <span className='absolute w-10 h-10 rounded-full animate-pulse opacity-100 bg-blue-700'></span>
        <span className='relative w-10 h-10 rounded-full animate-pulse opacity-5 bg-blue-700' ></span>
    </span>
    <div className='border-indigo-700 h-8 w-8 border-4 border-t-transparent rounded-full animate-spin border-b-transparent'></div>
    <div className='spin animate-ping w-[200px] h-[200px] flex justify-center items-center mx-auto my-[200px] bg-white rounded-full   '>
        <div className='spin  w-[200px] h-[200px] flex justify-center items-center mx-auto my-[200px] bg-white rounded-full   '></div>
<p className=' text-black'>Click me</p>
<div className='spin animate-ping w-[200px] h-[200px] flex justify-center items-center mx-auto my-[200px] bg-white rounded-full   '></div>
    
   
    </div>
    
    </>
  )
}

export default Movies