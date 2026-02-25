import React from 'react';
import Header from "./Header.jsx";
import Content from "./Content.jsx";
import './App.css';

export default function App() {
  return (
    < >
<div className="bg-white min-h-screen w-full block">     
   <Header  className='bg-white' />
   
   <Content className=' text-black' />
   </div>
    

    </>
  )
}
