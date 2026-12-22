import React from 'react'

const Navbar = () => {
  return (
   <nav className=' flex justify-between items-center  px-47  h-16 bg-slate-800 text-white'>
    <div className=' Logo font-bold text-white text-2xl'>
        <span className='text-green-700'>&lt;</span>
        Pass
        <span className='text-green-700'>OP/&gt;</span>
        </div>
    <ul>
        <li className='flex gap-5'>
            <a className='hover:font-bold' href="#">Home</a>
            <a className='hover:font-bold' href="#">About</a>
            <a className='hover:font-bold' href="#">Content</a>
        
        </li>
    </ul>

   </nav>
  )
}

export default Navbar
