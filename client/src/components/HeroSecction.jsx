import React from 'react'
import { assets } from '../assets/assets'
import { ArrowRight, CalendarIcon, ClockIcon } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const HeroSection = () => {

    const navigate=useNavigate()

    return (
        <div className='relative flex flex-col items-start justify-center gap-4 px-6 md:px-16 lg:px-36 pt-44 md:pt-52 pb-20 md:pb-32 min-h-screen overflow-hidden'>
            {/* Background Image */}
            <div className='absolute inset-0 -z-10'>
                <img src="/backgroundImage.png" alt="background" className='w-full h-full object-cover'/>
                <div className='absolute inset-0 bg-black/40'></div>
            </div>
            
            {/* Content */}
            <img src={assets.marvelLogo} alt="" className='max-h-11 lg:h-11 relative z-10'/>

            <h1 className='text-5xl md:text-[70px] md:leading-tight font-semibold max-w-2xl relative z-10'>Gaurdians <br/> of the Galaxy</h1>

            <div className='flex items-center gap-4 text-gray-300 relative z-10'>
                <span> Action | Adventure | Sci-Fi</span>
                <div className='flex items-center gap-1'>
                    <CalendarIcon className='w-4.5 h-4.5'/>2018
                </div>
                <div className='flex items-center gap-1'>
                    <ClockIcon className='w-4.5 h-4.5'/>2h 8m
                </div>
            </div>
            <p className='max-w-md text-gray-300'>In a post-apocalyptic world where cities ride on wheels and consume each other to survive, two people meet in London and try to stop a conspiracy.</p>
            <button onClick={()=>navigate("/movies")} className='flex items-center gap-1 px-6 py-3 text-sm bg-primary hover:bg-primary-dull transition rounded-full font-medium cursor-pointer'>
                Expore Movies
                <ArrowRight className='w-5 h-5'/>
            </button>
        </div>
    )
}
export default HeroSection