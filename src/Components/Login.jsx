import React, { useState } from 'react'
import logo from './kangaroono_icon 1.png'
import { useNavigate } from 'react-router-dom';
import { FaRegEye,FaRegEyeSlash } from 'react-icons/fa';
import { MdCheckBoxOutlineBlank,MdOutlineCheckBox } from "react-icons/md";
import Dashboard from './Dashboard';

const Login = () => {
  const [show,setShow] = useState(false)
  const handleClick = () =>{
    setShow(!show)

  }

  const navigate = useNavigate();
  return (
    <div className=''>
        <div className='mx-20 my-8'>
            <img src={logo} alt="logo" className='h-12'/>
        </div>
        
        <div>
          <div className='flex flex-col justify-center items-center m-auto w-3xl border p-8 rounded-md border-gray-300'>
            <p className='text-4xl pb-4 font-bold text-gray-500'>Hi👋🏾, Welcome</p>
            <p className='text-xl font-medium text-gray-500 pb-18'>Login to your existing account</p>

            <div className="w-full flex flex-col items-start px-22 gap-4">
            <div className=''>
              <p className='text-gray-500'>Email Address</p>
              <input type="email" className='h-12 bg-gray-100 w-lg p-4 rounded-md'/>
            </div>

            <div>
              <p className='text-gray-500'>Password</p>
              <div className='flex items-center justify-between'>
                <input type={show ? "text" : "password"} className='h-12 bg-gray-100 w-lg p-4 rounded-md'/>
                {/* <img src={eye} alt="eye" className='h-6 w-6 ml-[-6vh] curs0r-pointer hover:text-[green] duration-300'/> */}
                <p onClick={handleClick} className='h-6 w-6 ml-[-4vh] curs0r-pointer hover:text-[green] duration-300'>{show ? <FaRegEyeSlash></FaRegEyeSlash>:<FaRegEye></FaRegEye>}</p>
              </div>
            </div>

            <div className='flex items-center justify-between w-lg'>
              <div className='flex gap-2 items-center justify-between'>
              {/* <p onClick={Clickit} className=''>{click ? <MdOutlineCheckBox /> : <MdCheckBoxOutlineBlank />}</p> */}
              <p onClick={handleClick} className='curs0r-pointer  hover:text-[green] duration-300'>{show ? <MdOutlineCheckBox></MdOutlineCheckBox>:<MdCheckBoxOutlineBlank></MdCheckBoxOutlineBlank>}</p>
              <p>Remember me</p>
              </div>
              <p className='text-[rgba(23,99,112,1)] font-medium text-lg cursor-pointer'
              onClick={() => navigate('/Forgotpassword')}>
                Forget password</p>
            </div>

            <div className='flex justify-center w-lg my-8'>
              <button className='bg-[rgba(23,99,112,1)] w-2xl justify-center py-4 text-white font-bold rounded-md'
              onClick={() => navigate('/Dashboard')}>Log In</button>
            </div>

            <div className='flex justify-center w-lg gap-4 font-medium'>
              <p>Don't have an account?</p>
              <p className='text-[rgba(23,99,112,1)]' 
              onClick={() => navigate('/Registration')}>
                 Create Account </p>
            </div>

          </div>
          </div>
            
            
        </div>
    </div>
  )
}

export default Login
