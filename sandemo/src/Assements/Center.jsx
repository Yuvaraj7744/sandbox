
import { FaPhone, FaShieldAlt, FaBullhorn, FaChartLine } from 'react-icons/fa';
import about9 from "../images/about9.jpg"


export const Center = () => {
  return (
    <div>
        <div className=' mt-20'>
        <p className="font-serif font-normal text-lg text-gray-500 mt-8 tracking-normal flex justify-center">
            WHAT WE DO?
        </p>
         <h1 className="font-serif font-bold text-4xl leading-tight text-gray-900 flex justify-center">The Signed we offer is Specifically <br /> designed to meet you needs</h1>
         </div>
  
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 p-8">

  <div className="flex flex-col items-center text-center p-6">
    <div className="bg-blue-500 rounded-full w-16 h-16 flex items-center justify-center mb-5">
      <FaPhone className="text-white text-2xl" />
    </div>
    <h3 className="text-lg font-semibold text-gray-800 mb-3">24/7 Support</h3>
    <p className="text-sm text-gray-500 mb-4">Etiam port sem malesuada magna mollis <br />euismod.Donec ullamcorper nulla non <br />metus auctor fringila..</p>
    <a href="#" className="text-blue-500 text-sm">Learn More →</a>
  </div>
  

  <div className="flex flex-col items-center text-center p-6">
    <div className="bg-blue-500 rounded-full w-16 h-16 flex items-center justify-center mb-5">
      <FaShieldAlt className="text-white text-2xl" />
    </div>
    <h3 className="text-lg font-semibold text-gray-800 mb-3">Secure Payments</h3>
    <p className="text-sm text-gray-500 mb-4">Etiam port sem malesuada magna mollis <br />euismod.Donec ullamcorper nulla non <br />metus auctor fringila..</p>
    <a href="#" className="text-blue-500 text-sm">Learn More →</a>
  </div>
  
  <div className="flex flex-col items-center text-center p-6">
    <div className="bg-blue-500 rounded-full w-16 h-16 flex items-center justify-center mb-5">
      <FaBullhorn className="text-white text-2xl" />
    </div>
    <h3 className="text-lg font-semibold text-gray-800 mb-3">Daily Updates</h3>
    <p className="text-sm text-gray-500 mb-4">Etiam port sem malesuada magna mollis <br />euismod.Donec ullamcorper nulla non <br />metus auctor fringila.</p>
    <a href="#" className="text-blue-500 text-sm">Learn More →</a>
  </div>
  

  <div className="flex flex-col items-center text-center p-6">
    <div className="bg-blue-500 rounded-full w-16 h-16 flex items-center justify-center mb-5">
      <FaChartLine className="text-white text-2xl" />
    </div>
    <h3 className="text-lg font-semibold text-gray-800 mb-3">Market Research</h3>
    <p className="text-sm text-gray-500 mb-4">Etiam port sem malesuada magna mollis <br />euismod.Donec ullamcorper nulla non <br />metus auctor fringila.</p>
    <a href="#" className="text-blue-500 text-sm">Learn More →</a>
  </div>
</div>
          

          <div className='flex justify-center align-middle'>
              <img src={about9} alt="" className=' w-150 h-100 ml-20' />
            <div >
              <p className='font-robotics ml-20 font-extrabold text-4xl leading-tight text-gray-900 flex justify-center'>How It Works?</p>
              <p className='ml-20 font-normal text-lg text-gray-500 mt-8 tracking-normal'>So here are three working steps why our <br /> valued customers choose us.</p>

  <div className="flex items-start ml-10 mb-6">
    <div className="w-10 h-10 flex items-center justify-center bg-blue-500 text-white rounded-full mr-4 text-lg font-bold">1</div>
    <div>
      <div className="font-bold text-lg mb-1">Collect Ideas</div>
      <div className="text-gray-500 text-base">
        Nulla vitae elit libero pharetra augue dapibus. Praesent commodo cursus.
      </div>
    </div>
  </div>

  <div className="flex items-start ml-10 mb-6">
    <div className="w-10 h-10 flex items-center justify-center bg-blue-500 text-white rounded-full mr-4 text-lg font-bold">2</div>
    <div>
      <div className="font-bold text-lg mb-1">Data Analysis</div>
      <div className="text-gray-500 text-base">
        Vivamus sagittis lacus vel augue laoreet. Etiam porta sem malesuada magna.
      </div>
    </div>
  </div>

  <div className="flex items-start ml-10 mb-6">
    <div className="w-10 h-10 flex items-center justify-center bg-blue-500 text-white rounded-full mr-4 text-lg font-bold">3</div>
    <div>
      <div className="font-bold text-lg mb-1">Finalize Product</div>
      <div className="text-gray-500 text-base">
        Cras mattis consectetur purus sit amet. Aenean lacinia bibendum nulla sed.
      </div>
    </div>
  </div>
</div>
               </div>

             </div>
     
  )
}
 export default Center;