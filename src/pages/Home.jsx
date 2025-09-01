import React from 'react'
import Navbar from '../components/Navbar'
import hero_banner from '../assets/hero_banner.jpg'
import hero_title from '../assets/hero_title.png'
import play_icon from '../assets/play_icon.png'
import info_icon from '../assets/info_icon.png';
import Cards from '../components/Cards'
import Footer from '../components/Footer'
const Home = () => {
  return (
    <>
   <div>
     

  <div className="relative">
    <Navbar />
          {/* Background image */}
          <img src={hero_banner} className="w-screen " />

          {/* Overlay content */}
          <div className="absolute top-[240px] left-10">
            <img src={hero_title} className="w-[500px]"  />
            <p className="text-white max-w-xl mt-4">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Deleniti aut distinctio ipsa mollitia temporibus
              qui cum esse numquam! Ea neque quis modi, at impedit dignissimos vitae nemo porro sed tempore.
            </p>
            <div className='flex gap-4'>
            <div className='flex flex-row bg-white w-[70px] h-[40px] mt-5 rounded-lg hover:bg-gray-200'>
                <img src={play_icon} className='w-[20px] h-4 my-3.5 mx-1  pl-2' />
            <button className='text-black '>play</button>
            </div>
           <div className='btn flex  w-[120px] h-[40px] mt-5 rounded-lg '>
           <img src={info_icon} className='w-[30px] h-5 my-3 mx-1  pl-2 ' />
            <button className='text-white hover:text-black'>More Info</button>
            </div>
            </div>
            
          </div>
          <Cards />
          <Cards title={'Blockbuster movies'} />
          <Cards title={'Top picks for you '} />
          <Cards title={'Upcoming movies'} />
   </div>
    <Footer />
   </div>
  

   

    </>
  )
}

export default Home