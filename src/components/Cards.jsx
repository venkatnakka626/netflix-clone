import React from 'react'
import card1 from '../assets/cards/card1.jpg';
import card2 from '../assets/cards/card2.jpg';
import card3 from '../assets/cards/card3.jpg';
import card4 from '../assets/cards/card4.jpg';
import card5 from '../assets/cards/card5.jpg';
import card6 from '../assets/cards/card6.jpg';
import card7 from '../assets/cards/card7.jpg';
import card8 from '../assets/cards/card8.jpg';
import card9 from '../assets/cards/card9.jpg';
import card10 from '../assets/cards/card10.jpg';
import card11 from '../assets/cards/card11.jpg';
import card12 from '../assets/cards/card12.jpg';
import card13 from '../assets/cards/card13.jpg';
import card14 from '../assets/cards/card14.jpg';
const Cards = ({title}) => {

    const movies=[
        {
        img:card1,
        name:"kung fu panda",
        changed:105

    },
       {
        img:card2,
        name:"kung fu panda",
        number:105

    },
       {
        img:card3,
        name:"kung fu panda"

    },
       {
        img:card4,
        name:"kung fu panda"

    },
       {
        img:card5,
        name:"kung fu panda"

    },
       {
        img:card6,
        name:"kung fu panda"

    },
       {
        img:card7,
        name:"kung fu panda"

    },
       {
        img:card8,
        name:"kung fu panda"

    },
       {
        img:card9,
        name:"kung fu panda"

    },
       {
        img:card10,
        name:"kung fu panda"

    },
       {
        img:card11,
        name:"kung fu panda"

    },
       {
        img:card12,
        name:"kung fu panda"

    },
       {
        img:card13,
        name:"kung fu panda"

    },
       {
        img:card14,
        name:"kung fu panda"

    },
]



  return (
    <>
    <p className='font-extrabold text-xl font-mono border-l-6 border-gray-500 m-5 '> {title?title:'Popular on Netflix'}</p>
    <div className='flex overflow-x-auto gap-4 px-5 scrollbar-hide '>
        
    {
        movies.map((movie,index)=>
        (
            <div className='flex-shrink-0 '>
        <img src={movie.img} className='w-[360px] h-[200px] hover:w-[490px] hover:h-[300px] transition-all 
        hover:rounded-lg hover:shadow-[0_0_10px_2px_indigo] 
  duration-700 ' />
        

    </div>
    
        ))
    }
    </div>
    </>
  )
}

export default Cards
