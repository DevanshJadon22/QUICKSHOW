import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'
import { MenuIcon, SearchIcon, TicketIcon, TicketPlus, XIcon } from 'lucide-react'
import { useClerk, UserButton, useUser } from '@clerk/clerk-react'
import { useAppContext } from '../context/AppContext'

const Navbar=()=>{
    const [isOpen,setIsOpen]=useState(false)
    const {user}=useUser()
    const {openSignIn}=useClerk()

    const navigate=useNavigate()

    const {favoriteMovies}=useAppContext()

  return(
    <div className='fixed top-0 left-0 z-50 w-full flex items-start justify-between px-6 md:px-16 lg:px-36 py-5'>
        <Link to='/' className='max-md:flex-1'>
            <img src={assets.logo} alt='' className='w-36 h-auto'/>
        </Link>
        {/* Mobile menu overlay */}
        <div className={`max-md:fixed max-md:inset-0 max-md:bg-black/80 max-md:z-50 max-md:flex max-md:items-center max-md:justify-center md:static md:flex md:flex-row md:items-center md:gap-8 md:px-8 md:py-3 md:rounded-full md:backdrop-blur md:bg-white/10 md:border md:border-gray-300/20 max-md:transition-all max-md:duration-300 ${isOpen ? 'max-md:visible max-md:opacity-100' : 'max-md:invisible max-md:opacity-0'} max-md:flex-col max-md:gap-8 overflow-hidden`}> 
            {/* Close icon for mobile */}
            <XIcon className='md:hidden absolute top-6 right-6 w-6 h-6 cursor-pointer' onClick={()=>setIsOpen(false)}/>
            <Link onClick={()=>{scrollTo(0,0);setIsOpen(false)}} to='/'>Home</Link>
            <Link onClick={()=>{scrollTo(0,0);setIsOpen(false)}} to='/movies'>Movies</Link>
            <Link onClick={()=>{scrollTo(0,0);setIsOpen(false)}} to='/'>Theaters</Link>
            <Link onClick={()=>{scrollTo(0,0);setIsOpen(false)}} to='/'>Releases</Link>
            {favoriteMovies.length> 0 &&  <Link onClick={()=>{scrollTo(0,0);setIsOpen(false)}} to='/favorite'>Favorites</Link>}
        </div>
        <div className='flex items-center gap-8'>
            <SearchIcon className='max:md-hidden w-6 h-6 cursor-pointer'/>
            {!user?(<button onClick={openSignIn} className='px-4 py-1 sm:px-7 sm:py-2 bg-primary hover:bg-primary-dull transition rounded-full font-medium cursor-pointer'>Login</button>):(<UserButton afterSignOutUrl='/'><UserButton.MenuItems><UserButton.Action label='My Bookings' labelIcon={<TicketPlus width={15}/>} onClick={()=>navigate('/my-bookings')}/></UserButton.MenuItems></UserButton>)}
        </div>
        {/* Hamburger menu icon for mobile */}
        <MenuIcon className='max-md:ml-4 md:hidden w-8 h-8 cursor-pointer' onClick={()=>setIsOpen(true)}/>
    </div>
  )
}

export default Navbar