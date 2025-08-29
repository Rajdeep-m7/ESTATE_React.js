import React from 'react'
import { assets } from '../src/assets/assets';

const About = () => {
  return (
    <div>
        <div id='About' className='flex flex-col w-full overflow-hidden my-20'>
            <h1 className='font-bold text-[2.5rem] text-center'>About <span className='font-light underline underline-offset-4 decoration-2'>Our Brand</span></h1>
            <p className='text-center font-serif mb-5 mt-5 text-[1.2rem]'>Passionate About Properties, Dedicated to Your Vision</p>
            <div className='flex flex-col gap-20 md:flex-row m-10 items-center'>
                <img src={assets.brand_img} className='w-full sm:w-1/2 max-w-lg md:ml-15' />
                <div className='flex flex-col md:w-[600px] justify-center lg:ml-20 gap-10'>
                    <div className='grid grid-cols-2 gap-5 md:gap-10 w-full 2xl:pr-28 items-center text-center '>
                        <div>
                            <p className='text-[2.3rem] font-semibold'>10+</p>
                            <p>years of Excellence </p>
                        </div>
                        <div>
                            <p className='text-[2.3rem] font-semibold'>12+</p>
                            <p>project Completed</p>
                        </div>
                        <div>
                            <p className='text-[2.3rem] font-semibold'>20+</p>
                            <p>Mn. Sq. Ft. Delivered </p>
                        </div>
                        <div>
                            <p className='text-[2.3rem] font-semibold'>25+</p>
                            <p>Ongoinng Projects </p>
                        </div>
                    </div>
                    <div>
                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book</p>
                    </div>
                    <div>
                        <button className='bg-blue-600 px-8 py-2 rounded-xl cursor-pointer text-white font-semibold hover:bg-blue-700'>Learn more</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default About;