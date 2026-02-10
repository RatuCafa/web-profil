import React from 'react'
import {HiArrowNarrowRight} from 'react-icons/hi'

const Home = () => {
  return (
    <div name='home' className= 'w-full h-screen bg-[#312949]'>
        {/* Container */}
        <div className='max-w-[1000px] mx-auto px-8 flex flex-col justify-center h-full'>
            <p className='text-pink-600'>Hi, My name is</p>
            <h1 className='text-4xl sm:text-7xl font-bold text-[#ccd6f6] '>Ratu Carmenita</h1>
            <h2 className='text-4xl sm:text-7xl font-bold text-[#8892b0]'>Im Student at SMK Telkom Malang</h2>
            <p className='text-[#8892b0] py-4 max-w-[700px]'>Halo ini caca lagii!</p>
        <div>
          <a href="/About">
            <button className='text-white group m border-2 px-6 py-3 my-2 flex items-center hover:bg-pink-600 hover:border-pink-600'>About Me
            <span className='group-hover:rotate-0 duration-300'>
            <HiArrowNarrowRight className='ml-3' />
            </span>
           </button>
           </a>
        </div>
        </div>
    </div>
  )
}

export default Home;