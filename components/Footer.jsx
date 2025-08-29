import React from 'react'

const Footer = () => {
  return (
  <footer className=" relative footer sm:footer-horizontal bg-base-200 text-base-content pt-10 flex flex-wrap gap-7 justify-around bg-blue-950 text-white mt-10 pb-20 md:pb-15 ">
    
  <nav className='flex flex-col gap-1.5'>
    <h6 className="footer-title font-semibold text-xl">Company</h6>
    <a className="hover:text-gray-500 cursor-pointer">About us</a>
    <a className="hover:text-gray-500 cursor-pointer">Contact</a>
    <a className="hover:text-gray-500 cursor-pointer">Jobs</a>
  </nav>
  <nav className='flex flex-col gap-1.5'>
    <h6 className="footer-title font-semibold text-xl">Legal</h6>
    <a className="hover:text-gray-500 cursor-pointer">Terms of use</a>
    <a className="hover:text-gray-500 cursor-pointer">Privacy policy</a>
    <a className="hover:text-gray-500 cursor-pointer">Cookie policy</a>
  </nav>
  <form >
    <h6 className="footer-title font-semibold text-xl">Newsletter</h6>
    <fieldset className="w-50 flex flex-col gap-2 mt-2">
      <label>Enter your email address</label>
      <div className='flex gap-2'>
        <input
          type="text"
          placeholder="username@site.com"
           className='p-1.5 bg-gray-900 rounded-sm border-0'/>
        <button className="btn bg-blue-600 p-0.5 rounded-sm cursor-pointer">Subscribe</button>
      </div>
    </fieldset>
  </form>
  <aside className='absolute bottom-0 mx-5 mb-2 text-center'>
    <p>Copyright © {new Date().getFullYear()} - All right reserved by ESTATE Ltd</p>
  </aside>
</footer>
  )
}

export default Footer;