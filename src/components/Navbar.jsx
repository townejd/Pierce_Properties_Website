import React, { useEffect, useState } from 'react'
import { LuAlignJustify, LuX } from 'react-icons/lu'

const Navbar = () => {
    const [showMobileMenu, setShowMobileMenu] = useState(false);

    useEffect(()=>{
        if(showMobileMenu){
            document.body.style.overflow = 'hidden'
        }else{
            document.body.style.overflow = 'auto'
        }
        return ()=>{
            document.body.style.overflow = 'auto'
        }
    },[showMobileMenu])

    return (
    <div className='absolute top-0 left-0 w-full z-10 bg-gray-900/80'>
        <div className='container mx-auto flex justify-between items-center py-4 px-6 md:px-20 lg:px-32'>
            <ul/>
            <ul className='hidden md:flex gap-7 text-white'>
                <a onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className='cursor-pointer hover:text-gray-400'>Home</a>
                <a onClick={() => window.scrollTo({ top: document.getElementById('Properties').offsetTop, behavior: 'smooth' })} className='cursor-pointer hover:text-gray-400'>Properties</a>
            </ul>
            <ul/>
            <LuAlignJustify onClick={()=>setShowMobileMenu(true)} color="white" className='md:hidden w-7 cursor-pointer' />
        </div>
        {/* ------------- mobile-menu --------------- */}
        <div className={`md:hidden ${showMobileMenu ? 'fixed w-full' : 'h-0 w-0'} fixed w-full right-0 top-0 bottom-0 overflow-hidden bg-white transition-all`}>
            <div className='flex justify-end p-6 cursor-pointer'>
                <LuX onClick={()=>setShowMobileMenu(false)} className='w-6' alt="" />
            </div>
            <ul className='flex flex-col items-center gap-2 mt-5 px-5 text-lg font-medium'>
                <a onClick={() => {
                    setShowMobileMenu(false);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                }} className='px-4 py-2 rounded-full inline-block'>Home</a>
                <a onClick={() => {
                    setShowMobileMenu(false);
                    window.scrollTo({ top: document.getElementById('Properties').offsetTop, behavior: 'smooth' });
                }} className='px-4 py-2 rounded-full inline-block'>Properties</a>
            </ul>
        </div>
    </div>
  )
}

export default Navbar
