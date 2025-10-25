import React from 'react'
import about12 from '../images/about12.jpg'
import { BiSolidCheckCircle } from "react-icons/bi";

export const Middle = () => {
  return (
    <div className="container mx-auto ml-20 px-4 py-12">
      <div className="flex flex-col md:flex-row items-start gap-8 mb-8">
        
        <div className="w-full md:w-5/12">
          <img 
            src={about12} 
            alt="About us" 
            className="w-full h-auto rounded-3xl shadow-lg" 
          />
        </div>

        <div className="w-full md:w-7/12  ml-20 md:-mt-8">
          <p className="font-manrope font-normal text-sm text-gray-500 tracking-wider mb-4">
            WHO ARE WE?
          </p>

          <h1 className="font-bold font-serif text-2xl md:text-4xl leading-tight text-gray-900 mb-6">
            Company that believes in the <br className="hidden md:block" />
            power of creative strategy
          </h1>

          <p className="text-gray-600 leading-relaxed mb-8">
            Cum sociis natoque penatibus et magnis dis parturient montes,<br /> nascetur 
            ridiculus mus. Cras justo odio, dapibus ac facilisis in,<br /> egestas eget quam. 
            Praesent commodo cursus magna, vel <br /> scelerisque nisl consectetur et.
          </p>

          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <BiSolidCheckCircle className="text-teal-500 text-xl  mt-1" />
              <span className="text-gray-700">
                Aenean eu leo quam ornare curabitur blandit tempus.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <BiSolidCheckCircle className="text-teal-500 text-xl mt-1" />
              <span className="text-gray-700">
                Nullam quis risus eget urna mollis ornare donec elit.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <BiSolidCheckCircle className="text-teal-500 text-xl mt-1" />
              <span className="text-gray-700">
                Etiam porta sem malesuada magna mollis euismod.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <BiSolidCheckCircle className="text-teal-500 text-xl  mt-1" />
              <span className="text-gray-700">
                Fermentum massa vivamus faucibus amet euismod.
              </span>
             </li>
            </ul>
            </div>
           </div>
    </div>
  )
}
 export default Middle;
