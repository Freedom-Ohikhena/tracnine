import React from 'react'
import logo from './kangaroono_icon 1.png'
import forgot from './Forgot.png'
import { useNavigate } from 'react-router-dom';


const Forgotpassword = () => {
    const navigate = useNavigate();

    
  return (
    <div>
        <div className="mx-28">
            <img src={logo} alt="logo" className="h-18" />
        </div>

        <div className="flex justify-between py-8 mt-12 mx-60 rounded-md">

            <div className='w-[20vw]'>
                <p className='text-gray-400 font-medium text-4xl pt-8 pb-6 w-80'>Forgot Password</p>
                <p className='text-sm w-80'>Fill in your E-mail address to recover your password</p>
                <div className="flex flex-col gap-2">
                    <p className='text-xs mt-8'>Email Address</p>
                    <input type='email' className="h-12 bg-gray-100 w-[25vw] px-4 rounded-md" />
                </div>

                <button className='border border-[rgba(23,99,112,1)] px-8 py-4 mt-8 w-[25vw] rounded-xl text-white bg-[rgba(23,99,112,1)]'
                onClick={() => navigate('/Resetpassword')}
                >Continue</button>
            </div>

            <div >
                <img src={forgot} alt="logo" className='w-[30vw] h-[40vh]'/>

            </div>


            

        </div>
      
    </div>
  )
}

export default Forgotpassword
