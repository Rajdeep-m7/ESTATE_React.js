import React from 'react'
import Navbar from './Navbar'
const Header = () => {
  return (
    <div className='min-h-screen bg-cover bg-center overflow-hidden flex flex-col justify-center items-center w-full' style={{backgroundImage: "URL('header_img.png')"}} id="Header">
        <Navbar />
        <div className="text-center mx-auto text-white">
          <h1 className="font-bold text-5xl sm:text-6xl lg:text-[82px] max-w-3xl inline-block px-2 ">explore homes that fit yours dreams</h1>
          <div className="flex max-[350px]:flex-col max-[350px]:mx-10 mt-10 gap-10 justify-center">
            <a href="#Projects" className="text-xl border-2 px-8 py-3 rounded-xl hover:bg-gray-200 hover:text-black">Projects</a>
            <a href="#Contacts" className="text-xl border-2 px-8 py-3 rounded-xl bg-blue-700 hover:bg-blue-800">Contact Us</a>
          </div>
        </div>
    </div>
  )
}

export default Header