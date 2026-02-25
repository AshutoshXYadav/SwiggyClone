import React from 'react'
import swiggy from './assets/swiggy.png'
import { SlArrowDown } from "react-icons/sl";
import { useState } from 'react';
import { BiSolidOffer } from "react-icons/bi";
import { IoIosSearch } from "react-icons/io";
import { FaHandsHelping } from "react-icons/fa";
import { PiSignInBold } from "react-icons/pi";



 


export default function header() {
  const [toggle, setToggle] = useState(false);

  const handleClick = () => {
    console.log('clicked');
    setToggle(true);
  }

  const closeSideMenu = () => {
    setToggle(false);
  }

  let links= [
    {
      name: "search",
      logo: <IoIosSearch className="inline text-xl"/>
    },
    {
      name: "offers",
      logo: <BiSolidOffer className="inline text-xl"/>},
    {
      name: "help",
      logo: <FaHandsHelping className="inline text-xl"/>},
    {
      name: "sign in",
      logo: <PiSignInBold className="inline text-xl"/>},
    {
      name: "cart",
      logo: <div className="inline text-xl">🛒</div>}
  ]


  return (
    < >
    <div onClick={closeSideMenu} className='black/50 fixed inset-0 duration-500 ' style={
      {
        opacity: toggle? 1:0,
        visibility: toggle? "visible":"hidden"
      }
    }>
      <div onClick={(e)=>{
        e.stopPropagation();
      }} className=' w-[360px] h-screen bg-amber-50 absolute duration-[400]'  style={{transform: toggle? 'translateX(0%)' : 'translateX(-100%)'}}>

      </div>
    </div>
    
   
    <div className='bg-white border-5  text-black p-4 text-center text-2xl font-bold w-full  top-0 left-0 z-50 h-20 flex shadow-xl'>
        <img src={swiggy} className='w-20 h-14 inline-block mr-2 left-2 top-0 items-center p-1' />

        <div className=''>
          <span onClick={handleClick} className='font-medium flex block gap-4 text-sm pt-5   ' >Kharajpur 
            <div> Punjab ,India</div>
             <div className='text-xs pt-1 decoration-black'><SlArrowDown /></div></span>
          </div>

        
          <nav className ='flex gap-4 list-none pt-5 hidden md:flex  ml-auto mr-3 align-middle mb-5 p-2
           ' style={{fontSize: "18px", fontWeight: "500"}}> 
           {links.map((link, index) => {
            return (
              <li key={index}>{link.name} {link.logo}</li>
            )
          })}


            
            
          </nav>
  
        

      </div>  
    </>
  )
}
