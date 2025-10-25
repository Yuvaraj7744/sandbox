import { useState } from 'react';
import FirstHeader from './Assements/FirstHeader';
import Center from './Assements/Center.jsx';  
import Zero from './Assements/Zero';  
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import {Middle} from './Assements/Middle.jsx'
import Profile from './Assements/Profile.jsx'
import Middletext from './Assements/Middletext.jsx'
import Footer from './Assements/Footer.jsx'
function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='font-serif'>
      <FirstHeader/>
      <Center />
      <Zero />
      <Middle />
      <Profile />
      <Middletext />
        <Footer />
    
    </div>
  )
}

export default App
