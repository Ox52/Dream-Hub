"use client"
import { Navlinks } from '@/constant/constant'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import { HiBars3BottomRight } from 'react-icons/hi2'
import { LuNetwork } from 'react-icons/lu'

type Props ={

  openNav:()=>void
}

const Nav = ({openNav}:Props) => {


  const[navBg,setNavBg] =useState(false)
  useEffect(()=>{

    const handler =()=>{
      if(window.scrollY>=90) setNavBg(true)
        if(window.scrollY<90) setNavBg(false)

          window.addEventListener("scroll",handler);
          return ()=>window.removeEventListener("scroll",handler)
    }
  },[]);
  return (
    <div className={`   transition-all ${ navBg ? "bg-white shadow-md ":"fixed"} duration-200 h-[12vh] z-[10000]  fixed w-full `}>


      <div className='flex items-center h-full justify-between w-[92%] mx-auto'>

        <div className='flex items-center sm:space-x-20'>

          {/* logo */}


          <div className=' flex items-center space-x-2'>
            <div className=' w-10 h-10 bg-cyan-800 rounded-full flex items-center justify-center flex-col'>

              <LuNetwork className=' w-5 h-5 text-white'/>
            </div>
            <h1 className='text-xl  sm:block md:text-2xl text-cyan-800 font-bold'> DevHire</h1>
          </div>

          <div className='hidden lg:flex items-center space-x-10'>

            {Navlinks.map((links)=>{
              return (
                <Link
                  key={links.id} href={links.url}
                  className='text-base hover:text-cyan-700 font medium
                  transition-all duration-200'
                >

                  <p> {links.label}</p>
                </Link>
              );
            })}
          </div>

        </div>
       {/* Button */}

       <div className='flex items-center space-x-4'>


        <button className='px-8 py-2.5 text-xs sm:text-sm rounded-lg cursor-pointer bg-gray-200 hover:bg-gray-500 transition-all duration-300 '>Login/Register</button>
        {/*  job button */}

        <button className=' px-8 py-2.5 text-sm hidden sm:block cursor-pointer rounded-lg bg-cyan-700 hover:bg-cyan-900 transition-all text-white'>Job Post</button>

        {/* theme toggler */}

        {/* burger menu */}


        <HiBars3BottomRight onClick={openNav} className='w-8 h-8 cursor-pointer text-black lg:hidden'/>
       </div>
      

      </div>
    </div>
  )
}

export default Nav