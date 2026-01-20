// import React from 'react'
// import logo from './kangaroono_icon 1.png'
// import { FaRegEye, FaRegEyeSlash } from "react-icons/fa6";


// const Resetpassword = () => {
//   return (
//     <div>
//         <div className="mx-28">
//             <img src={logo} alt="logo" className="h-18" />
//         </div>

//         <div>

//             <div>
//                 <p className='text-gray-500 font-medium text-4xl pt-8 pb-6 w-80'>Reset Password</p>
//                 <p>Set your new password</p>

//             </div>

            
//         </div>
      
//     </div>
//   )
// }

// export default Resetpassword


import React, { useState } from 'react'
import logo from './kangaroono_icon 1.png'
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa6";

const Resetpassword = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <div>
      <div className="mx-28 my-12">
        <img src={logo} alt="logo" className="h-18" />
      </div>

      <div className="flex flex-col items-center mx-92 p-12 rounded-lg border border-gray-300">
        <p className="text-gray-600 font-medium text-4xl pb-4">
          Reset Password
        </p>
        <p className="text-gray-500 text-lg mb-8">Set your new password</p>

        {/* PASSWORD */}
        <div className="mb-6 w-[32vw]">
          <p className="mb-2 text-gray-600">Password</p>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              className="h-12 bg-gray-100 w-full px-4 pr-12 rounded-md"
            />
            <span
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-gray-600 hover:text-[rgba(23,99,112,1)]"
            >
              {showPassword ? <FaRegEyeSlash size={18} /> : <FaRegEye size={18} />}
            </span>
          </div>
        </div>

        {/* CONFIRM PASSWORD */}
        <div className="mb-6 w-[32vw]">
          <p className="mb-2 text-gray-600">Confirm Password</p>
          <div className="relative">
            <input
              type={showConfirm ? "text" : "password"}
              className="h-12 bg-gray-100 w-full px-4 pr-12 rounded-md"
            />
            <span
              onClick={() => setShowConfirm(!showConfirm)}
              className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-gray-600 hover:text-[rgba(23,99,112,1)]"
            >
              {showConfirm ? <FaRegEyeSlash size={18} /> : <FaRegEye size={18} />}
            </span>
          </div>
        </div>

        {/* SUBMIT BUTTON */}
        <button className="mt-4 bg-[rgba(23,99,112,1)] w-[32vw] text-white px-12 py-3 rounded-md">
          Reset Password
        </button>
      </div>
    </div>
  )
}

export default Resetpassword
