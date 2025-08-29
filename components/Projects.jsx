import React, { useEffect, useState } from 'react'
import { assets, projectsData } from '../src/assets/assets'

function Projects() {
    const [currentIndex , setCurrentIndex]= useState(0);
    const [cardsToShow , setCardsToShow]= useState(1);

    useEffect(()=>{
   const upDateCardsToShow = () => {
      if (window.innerWidth >= 1024) {
        setCardsToShow(4) 
      } else if (window.innerWidth >= 768) {
        setCardsToShow(2)
      } else {
        setCardsToShow(1) 
      }
    }
        upDateCardsToShow();
        window.addEventListener('resize', upDateCardsToShow);
        return()=> window.removeEventListener('resize',upDateCardsToShow)
    },[]);

    const nextProject=()=>{
        setCurrentIndex((prevIndex)=> (prevIndex+1)%projectsData.length)
    }
    const prevProject=()=>{
        setCurrentIndex((prevIndex)=> prevIndex===0 ? projectsData.length-1 : prevIndex-1)
    }
  return (
    <div>
        <div className='flex flex-col'>
             <h1 id='Projects' className='font-bold text-[2.5rem] text-center'>Projects <span className='font-light underline underline-offset-4 decoration-2'>Completed</span></h1>
            <p className='text-center font-serif mb-5 mt-5 text-[1.2rem] px-2'>Crafting Spaces, Building Legacies—Explore Our Portfolio</p>
        </div>
        <div>
            <div className='flex gap-2 md:gap-5 justify-end mr-10 mb-5'>
                <img className='p-3 rouded bg-gray-300 hover:bg-gray-400 cursor-pointer' src={assets.left_arrow} onClick={prevProject} />
                <img className='p-3 rouded bg-gray-300 hover:bg-gray-400 cursor-pointer' src={assets.right_arrow} onClick={nextProject} />
            </div>
            <div className='overflow-hidden'>
                <div className='flex gap-10 md:gap-15 ml-7 mb-10 transition-transform duration-500 ease-in-out'
                style={{transform:`translateX(-${(currentIndex*100)/(cardsToShow)}%)`}}
                >
                {projectsData.map((projects, index)=>(
                    <div key={index} className='flex flex-col shrink-0 shadow-2xl rounded-2xl mb-15'>
                        <img className='w-[250px] md:w-[320px] rounded-t-2xl' src={projects.image} />
                        <h1 className='p-2 text-center font-bold'>{projects.title}</h1>
                        <p className='text-center font-medium pb-2'>{projects.price} | {projects.location}</p>
                    </div>
                ))}
                </div>
            </div>
        </div>
    </div>
  )
}

export default Projects