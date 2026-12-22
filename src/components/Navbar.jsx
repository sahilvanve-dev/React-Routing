import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex justify-between py-4 px-8 bg-blue-500 text-white' >
      <h2 className='flex items-center'>Sahil Company</h2>
      <div className='flex gap-8'>
        <Link to='/'>Home</Link>
        <Link to='/about'>About</Link>
        <Link to='/contact'>Contact</Link>
      </div>
      
    </div>
  )
}

export default Navbar