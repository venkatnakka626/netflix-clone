import React from 'react'
import youtube_icon from '../assets/youtube_icon.png'
import twitter_icon from '../assets/twitter_icon.png'
import instagram_icon from '../assets/instagram_icon.png'
import facebook_icon from '../assets/facebook_icon.png'


const Footer = () => {
     const list=['Home','TV shows','Movies','News & Popular']
     const lists=['My List','Browse by Language']

  return (
    <>
    <div className='flex  flex-col  bg-zinc-950 mt-8'>
    <div className='flex gap-3 ml-[200px]'>
        <img src={youtube_icon} className='w-[40px] h-[40px]'/>
         <img src={twitter_icon} className='w-[40px] h-[40px]' />
          <img src={instagram_icon} className='w-[40px] h-[40px]'/>
           <img src={facebook_icon} className='w-[40px] h-[40px]'/>
    </div>
    <div className='text-white flex flex-col'>
        <div className='flex flex-row justify-around ml-[90px]'>
    {
        list.map((ob,index)=>
        (
            <ul>
                            <li key={index}>{ob}</li>
            </ul>
        ))
     
    }</div>
    <div className='flex flex-row justify-around ml-[90px]'>
       {  lists.map((ob,index)=>
        (
            <ul>
                            <li key={index}>{ob}</li>
            </ul>
        ))
       
    } </div>
    </div>
    <p className='text-zinc-600'>CopyRight 2025 netflix,INC</p>
    </div>
    </>
  )
}

export default Footer