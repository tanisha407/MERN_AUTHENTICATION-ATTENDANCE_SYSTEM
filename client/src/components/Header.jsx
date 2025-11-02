// import React, { useContext } from 'react'
// import { assets } from '../assets/assets'
// import { AppContent } from '../context/AppContext';

// const Header = () => {

//     const { userData } = useContext(AppContent);
//   return (
//     <div className="flex flex-col items-center mt-20 text-center px-4 text-gray-800">
//         <img src={assets.header_img} alt="header" className='w-36 h-36 rounded-full mb-6' />
//         <h1 className='flex items-center gap-2 text-xl sm:text-3xl font-medium mb-2'>Hey {userData ? userData.name : 'Developer'}!
//              <img src={assets.hand_wave} alt="hand-wave" className='w-9 aspect-square'/></h1>
//         <h2 className='text-3xl sm:text-5xl font-semibold mb-4'>Welcome to our website</h2>
//         <p className='mb-8 max-w-md'>Let's take a quick tour around our website</p>
//         <button className='border border-gray-500 rounded-full px-8 py-2.5 hover:bg-gray-100 transition-all'>Get Started</button>
//     </div>
//   )
// }

// export default Header


import React, { useContext } from 'react'
import { assets } from '../assets/assets'
import { AppContent } from '../context/AppContext'
import { toast } from 'react-toastify'

const Header = () => {
  const { userData } = useContext(AppContent)

  const handleGetStarted = () => {
    if (userData && userData.isAccountVerified) {
      // Try opening the .exe via the custom protocol
      window.location.href = 'faceapp://launch'

      // Optional: fallback after 10 seconds if app not launched
      setTimeout(() => {
        toast.error('Could not open app. Please make sure it is installed.')
      }, 10000)
    } else {
      toast.info('Please verify your account first!')
    }
  }

  return (
    <div className="flex flex-col items-center mt-20 text-center px-4 text-gray-800">
      <img src={assets.header_img} alt="header" className='w-36 h-36 rounded-full mb-6' />
      <h1 className='flex items-center gap-2 text-xl sm:text-3xl font-medium mb-2'>
        Hey {userData ? userData.name : 'Developer'}!
        <img src={assets.hand_wave} alt="hand-wave" className='w-9 aspect-square' />
      </h1>
      <h2 className='text-3xl sm:text-5xl font-semibold mb-4'>Welcome to our website</h2>
      <p className='mb-8 max-w-md'>Let's take a quick tour around our website</p>
      <button
        onClick={handleGetStarted}
        className='border border-gray-500 rounded-full px-8 py-2.5 hover:bg-gray-100 transition-all'
      >
        Get Started
      </button>
    </div>
  )
}

export default Header