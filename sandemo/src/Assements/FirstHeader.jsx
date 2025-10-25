
import { IoLocationOutline } from "react-icons/io5";
import { FiPhoneCall } from "react-icons/fi";
import { AiOutlineSend } from "react-icons/ai";
import sand from  "../images/sand.png";
import first from "../images/first.jpg"
import c1 from "../images/c1.png";
import c2 from "../images/c2.png";
import c3 from "../images/c3.png";
import c4 from "../images/c4.png";
import c5 from "../images/c5.png";
import c6 from "../images/c6.png";

export const FirstHeader = () => {
  return (
    <div> 
        <div className="flex space-x-2 bg-blue-500 p-4 text-white ">
           <div className="flex items-center space-x-1"> <IoLocationOutline />Moonshine St. 14/05 Light City</div>
            <p className="flex items-center ml-[60%] space-x-1"> <FiPhoneCall />00 (123) 456 78 90</p>
            <div className=" flex items-center ml-auto space-x-1"><AiOutlineSend/> sandbox@gmailcom</div>
      
        </div>
        <div className="flex  mt-10 ml-20">
        <img src={sand}  className="w-30 "/>
        <div className="flex justify-center gap-10 align-center">
      <select className="ml-50">
        <option value="">Demo</option>
      </select>
           <select>
        <option value="">Pages</option>
      </select>
           <select>
        <option value="">Projects</option>
      </select>
           <select>
        <option value="">Blogs</option>
      </select>
           <select>
        <option value="">Blocks</option>
      </select>
           <select>
        <option value="">Documentations</option>
      </select>
      </div>
           <select className="ml-">
        <option value="">EN</option>
         <option value="">DN</option>
        <option value="">ES</option>
      </select>
<button className="rounded-full bg-blue-600 text-white font-semibold px-8 py-2 shadow-none hover:bg-blue-700 cursor-pointer">Contact</button>
    </div>

    <div className="mt-20 relative">
        <div className="ml-20">
            <h1 className="font-serif font-extrabold text-4xl md:text-5xl lg:text-6xl leading-tight text-gray-900">
               We bring solutions to <br />
              make life easier for <br />
               our customers.</h1>
             <p className="font-serif  font-normal text-lg text-gray-500 mt-8 tracking-normal">
               We have considered our solutions to <br /> support every stage of your growth.
            </p>
          </div>
      <button className="rounded-full bg-blue-600 text-white font-semibold ml-20 mt-5 px-8 py-2 shadow-none hover:bg-blue-700">Explore Now</button>
       <button className="rounded-full bg-transparent text-blue-600 font-semibold px-8 py-2 border border-blue-600 hover:bg-blue-50">Free Trial</button>
          <img src={first} className="absolute top-0 left-200 bottom-200 w-160 h-100 object-cover" alt="image"/>
     <div className="flex justify-center align-middle w-25 gap-20 mt-40 ml-150">
      <img src={c1} alt="" />
      <img src={c2} alt="" />
      <img src={c3} alt="" />
      <img src={c4} alt="" />
      <img src={c5} alt="" />
      <img src={c6} alt="" />
     </div>
    </div>
    </div>
  )
}

export default FirstHeader;