import React, { useEffect, useState } from 'react'
import {assets} from "../src/assets/assets"
function Navbar() {
  const[showMobileMenu, setshowMobileMenu]=useState(false);
  const ShowMenu=()=>{
    setshowMobileMenu(true);
  }
  const HideMenu=()=>{
    setshowMobileMenu(false);
  }
  useEffect(()=>{
    if(showMobileMenu){
      document.body.style.overflow="hidden"
    }else{
      document.body.style.overflow="auto";
    }
    return ()=>{
      document.body.style.overflow="auto";
    }
  },[showMobileMenu])
  return (
    <div className='w-full absolute top-0 left-0 z-50'>
        <div className='grid grid-cols-[1fr_1.5fr_1fr] w-full justify-center items-center mt-4 md:px-18 lr:px-30 px-5'>
            <img className="m-auto" src={assets.logo} />
            <ul className='text-white md:flex md:justify-around hidden'>
                <a href="#Header" className="cursor-pointer hover:text-gray-400">Home</a>
                <a href="#About" className="cursor-pointer hover:text-gray-400">About</a>
                <a href="#Projects" className="cursor-pointer hover:text-gray-400">Projects</a>
                <a href="#Testimonials" className="cursor-pointer hover:text-gray-400">Testimonials</a>
            </ul>
            <button className="text-black bg-white py-2 px-6 text-[1.1rem] font-semibold rounded-2xl m-auto hover:bg-gray-300 cursor-pointer hidden md:block">signup</button>
            <img src={assets.menu_icon} className="absolute md:hidden w-7 right-3" onClick={ShowMenu}/>
        </div>
        <div className={`md:hidden fixed top-0 right-0 bottom-0 w-full bg-white transition-all duration-500 ease-in-out
    ${showMobileMenu ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-full pointer-events-none"}`}>
          <div className="fixed right-3 top-3 md:hidden ">
            <img src={assets.cross_icon} className='w-6 ' onClick={HideMenu} />
          </div>
          <ul className='flex flex-col gap-4 items-center text-lg font-medium mt-5'>
            <a onClick={HideMenu} href="#Header" className="px-4 py-2 rounded-full inline-block">Home</a>
            <a onClick={HideMenu} href="#About" className="px-4 py-2 rounded-full inline-block">About</a>
            <a onClick={HideMenu} href="#Projects" className="px-4 py-2 rounded-full inline-block">Projects</a>
            <a onClick={HideMenu} href="#Testimonials" className="px-4 py-2 rounded-full inline-block">Testimonials</a>
            <button>signup</button>
          </ul>
        </div>
    </div>
  )
};

export default Navbar;