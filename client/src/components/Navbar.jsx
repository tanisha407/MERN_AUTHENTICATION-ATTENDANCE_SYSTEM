import React from 'react'
import { assets } from '../assets/assets.js'
import { useNavigate } from 'react-router-dom'
import { useContext } from 'react'
import { AppContent } from '../context/AppContext.jsx'
import axios from 'axios';
import { toast } from 'react-toastify';

const Navbar = () => {

    const navigate = useNavigate();
    const { userData, backendUrl, setUserData, setIsLoggedin} = useContext(AppContent);

    const sendVerificationOtp = async () => {
      try {
        axios.defaults.withCredentials = true;
        const { data } = await axios.post(backendUrl + "/api/auth/send-verify-otp")
        if(data.success){
          navigate("/email-verify");
          toast.success(data.message);
        }else{
          toast.error(data.message);
        }

      } catch (error) {
        toast.error(error.message);
      }
    }

    const logout = async() =>{
      try {
        axios.defaults.withCredentials = true;
        const { data } = await axios.post(backendUrl + "/api/auth/logout");
        data.success && setIsLoggedin(false);
        data.success && setUserData(false);
        data.success && toast.success("Logged out successfully");
        navigate("/");
        
      } catch (error) {
        toast.error(error.message);
      }
    }

  return (
    <div className="w-full flex justify-between items-center p-4 small:p-6 small:px-24 absolute top-0">
        <img src={assets.logo} alt="logo" className='w-28 sm:w-32 mt-4 ml-3' />
        {userData ? <div className='w-8 h-8 flex justify-center items-center bg-black rounded-full text-white relative group mr-5'> {userData.name[0].toUpperCase()}
            <div className='absolute hidden group-hover:block top-0 right-0 text-black z-10 rounded pt-10'>
                <ul className='m-0 p-2 text-sm bg-gray-100 list-none'>
                   {!userData.isAccountVerified &&  <li onClick={sendVerificationOtp} className='py-1 px-2 hover:bg-gray-200 cursor-pointer'>Verify Email</li>}
                    <li onClick={logout} className='py-1 px-2 hover:bg-gray-200 cursor-pointer pr-10'>Logout</li>
                </ul>

            </div>
             </div>
        :
        <button onClick={() => navigate('/login')}
        className='flex items-center gap-2 border  border-gray-500 rounded-full px-6 py-2 text-gray-800 hover:bg-gray-100 transition-all mr-5'>Login<img src={assets.arrow_icon} alt="arrow" className="w-4 h-4"/></button>}
    </div>
  )
}

export default Navbar