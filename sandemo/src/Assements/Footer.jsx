import React from 'react'
import sand from '../images/sand.png'
import { FaInstagramSquare } from "react-icons/fa";
import { BsYoutube } from "react-icons/bs";
import { IoLogoTwitter } from "react-icons/io";
import { FaFacebook } from "react-icons/fa";

const Footer = () => {
  return (
    <div className='ml-20 flex gap-20'>
        <div className=''>
          <img src={sand} alt="" className='w-35' />
          <p className='font-serif mt-5'> 2025 Sandbox.All right reserved </p>
          <div className='flex p-2 gap-5 mt-5 hover:wt-2'>
            <FaInstagramSquare />
            <BsYoutube />
            <IoLogoTwitter />
            <FaFacebook />
          </div>
        </div>

        <div className='flex flex-col space-y-2'>
          <p className='font-semibold'>Get in Touch </p>
          <span className='block'>Moonshine St. 14/05 Light City, London, United Kingdom</span>
          <span className='block'>info@email.com</span>
          <span className='block'>00 (123) 456 78 90</span>
        </div>

        <div className='flex flex-col space-y-2'>
          <span className=''>
            <h1 className='font-semibold'>Learn More </h1>
            <p>About Us</p>
            <p>Our Story</p>
            <p>Projects</p>
            <p>Terms of Use </p>
            <p>Privacy Policy </p>
          </span>
        </div>

        <div className=''>
          <h1 className='font-semibold'>Our Newsletter </h1>
          <p>Subscribe to our newsletter to get our news & deals delivered to you.</p>
          <input type="email" placeholder='Email Adress ' />
          <button className='bg-blue-600 text-white px-5 py-2 rounded '>Join</button>
        </div>
    </div>
  )
}

export default Footer
