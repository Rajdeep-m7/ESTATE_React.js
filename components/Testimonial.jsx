import React from 'react'
import { assets, testimonialsData } from '../src/assets/assets'

const Testimonial = () => {
  return (
    <div className='mb-20' id="Testimonials">
        <div className='text-center my-10 mx-10'>
            <h1 className='font-bold text-[2rem]'>Customer <span className='font-light underline underline-offset-4 decoration-1 '>Testimonials</span></h1>
            <p>Real Stories from Those Who Found Home with Us</p>
        </div>
        <div className='flex  flex-wrap  gap-10 my-10 justify-center '>
            {testimonialsData.map((testimonial , index)=>(
                <div key={index} className='w-[250px] md:w-[300px] flex flex-col border-0 shadow-2xl p-5 rounded-2xl items-center'> 
                    <img src={testimonial.image} className='h-[100px] w-[100px] m-2' />
                    <h2 className='font-bold'>{testimonial.name}</h2>
                    <p>{testimonial.title}</p>
                    <div className='flex justify-center gap-0.5 p-2'>
                    {Array.from({length : testimonial.rating} ,(item,index)=>(
                        <img key={index} src={assets.star_icon} />
                    ))}
                    </div>
                    <p className='mb-3'>{testimonial.text}</p>
                </div>
            ))}
        </div>
    </div>
  )
}

export default Testimonial