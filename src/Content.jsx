import React, { useEffect } from 'react';
import { useState } from 'react';
import { FaArrowLeft } from "react-icons/fa6";
import { FaArrowRight } from "react-icons/fa6";
import data from "./assets/category.json";

 
export default function Content() {

   const itemsFetch = async () => {
    try {
         const response = await fetch('http://localhost:3000/items');
            const data = await response.json();
         console.log(data);}
        catch(error) {
            console.error('Error fetching items:', error);
        }}

useEffect(() => {
    itemsFetch();
}, [])

  return (
    <div className='w-full h-screen text-black m-4 text-2xl font-bold'> 
       <div>
        <div className=' flex justify-between'>
        <div>What's in your mind?</div>
        <div className='flex gap-2 mr-10'>
            <div className='w-10 h-10 border-4  rounded-full flex justify-end flex items-center p-2 '> <FaArrowLeft/></div>
             <div className='w-10 h-10 border-4  rounded-full flex justify-end flex items-center p-2 '><FaArrowRight/></div>
        </div>
       </div>
    

        <div className='flex mt-4 overflow-x-hidden gap-1'>
            {data.map((item,index) =>{
                return(
                    <div key={index}  className='w-50 h-40 bg-gray-200 rounded-lg  shrink-0 justify-center items-center gap-2 '>
                        <img src={item.image} className='w-16 h-16' />
                        <div >{item.name}</div>
                    </div>
                )
            })}

        </div>
        
    </div>
    
    </div>  )
    }