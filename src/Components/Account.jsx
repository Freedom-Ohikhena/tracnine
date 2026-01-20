// import React from 'react'
// import Nav from './Nav'
// import Nav2 from './Nav2'
// import conclase from './conclaseb.png'
// const Account = () => {
//   return (
//     <div>
//       <Nav/>
//       <div className="ml-[20vw] w-[80vw] flex flex-col">
//         <Nav2/>
//         <div className="w-full flex flex-col pt-24 px-8">


//           <div className='flex justify-between items-center rounded-lg p-6 bg-[rgba(210,234,238,1)]'>
//             <div className='flex gap-6'>
//             <img src={conclase} alt="conclase" />
//             <div>
//               <p className='text-3xl font-medium text-[rgba(23,99,112,1)] pb-2'>Conclase Hub</p>
//               <p>Get your mobile phones , tablets, Laptops and other gadget 
//                 <br />accessories from our store at discounted rate</p>
//             </div>
//             </div>
            
//             <button className="border px-8 py-4 w-[14vw] rounded-xl bg-[rgba(23,99,112,1)] text-white">
//               Edit Details
//             </button>

//           </div>
          

//           <div className='flex gap-8 my-8'>
//             <div className='border broder-gray-400 text-gray-400 p-4 font-medium rounded-lg w-[12vw] flex justify-center'>
//               <p>Business Details</p>
//             </div>
//             <div className='border broder-gray-400 text-gray-400 p-4 font-medium rounded-lg w-[12vw] flex justify-center'>
//               <p>Bank Details</p>
//             </div>
//             <div className='border broder-gray-400 text-gray-400 p-4 font-medium rounded-lg w-[12vw] flex justify-center'>
//               <p>Password Settings</p>
//             </div>
//             <div className='border broder-gray-400 text-gray-400 p-4 font-medium rounded-lg w-[12vw] flex justify-center'>
//               <p>Notification Settings</p>
//             </div>
//           </div>

//         </div>
//       </div>
      
//     </div>
//   )
// }

// export default Account



import React, { useState } from 'react'
import Nav from './Nav'
import Nav2 from './Nav2'
import conclase from './conclaseb.png'
import del from './delete.png'
import edit from './edit.png'
import { FaRegEye,FaRegEyeSlash } from 'react-icons/fa';

const Account = () => {
  const [activeTab, setActiveTab] = useState('business')

  const [show,setShow] = useState(false)
    const handleClick = () =>{
      setShow(!show)
  
    }

  return (
    <div>
      <Nav/>
      <div className="ml-[20vw] w-[80vw] flex flex-col">
        <Nav2/>
        <div className="w-full flex flex-col pt-24 px-8">

          {/* TOP CARD */}
          <div className='flex justify-between items-center rounded-lg p-6 bg-[rgba(210,234,238,1)]'>
            <div className='flex gap-6'>
              <img src={conclase} alt="conclase" />
              <div>
                <p className='text-3xl font-medium text-[rgba(23,99,112,1)] pb-2'>
                  Conclase Hub
                </p>
                <p>
                  Get your mobile phones , tablets, Laptops and other gadget
                  <br />accessories from our store at discounted rate
                </p>
              </div>
            </div>

            <button className="border px-8 py-4 w-[14vw] rounded-xl bg-[rgba(23,99,112,1)] text-white">
              Edit Details
            </button>
          </div>

          {/* TABS */}
          <div className='flex gap-8 my-8'>
            <div
              onClick={() => setActiveTab('business')}
              className={`border p-4 font-medium rounded-lg w-[12vw] flex justify-center cursor-pointer
              ${activeTab === 'business'
                ? 'bg-[rgba(23,99,112,1)] text-white'
                : 'text-gray-400'}
              `}
            >
              <p>Business Details</p>

              
            </div>
            

            <div
              onClick={() => setActiveTab('bank')}
              className={`border p-4 font-medium rounded-lg w-[12vw] flex justify-center cursor-pointer
              ${activeTab === 'bank'
                ? 'bg-[rgba(23,99,112,1)] text-white'
                : 'text-gray-400'}
              `}
            >
              <p>Bank Details</p>

              
            </div>

            <div
              onClick={() => setActiveTab('password')}
              className={`border p-4 font-medium rounded-lg w-[12vw] flex justify-center cursor-pointer
              ${activeTab === 'password'
                ? 'bg-[rgba(23,99,112,1)] text-white'
                : 'text-gray-400'}
              `}
            >
              <p>Password Settings</p>
            </div>

            <div
              onClick={() => setActiveTab('notification')}
              className={`border p-4 font-medium rounded-lg w-[12vw] flex justify-center cursor-pointer
              ${activeTab === 'notification'
                ? 'bg-[rgba(23,99,112,1)] text-white'
                : 'text-gray-400'}
              `}
            >
              <p>Notification Settings</p>
            </div>
          </div>

          {/* TAB CONTENT AREA */}
          <div className="bg-white rounded-lg p-6 min-h-[40vh]">

            {activeTab === 'business' && (
              <div>
                <p className="text-xl font-medium mb-4">Business Details</p>
                
                <div>
                  <p className='mb-2'>Business Address</p>
                  <input type="address" className="h-12 bg-gray-100 w-[30vw] px-4 pr-12 rounded-md"/>
                
                </div>

                <div>
                  <p className='font-medium mt-6'>ATTACHMENTS</p>

                  <div className="w-[30vw] max-w-xl">

                    <div className='flex justify-end'>
                      <span className="text-teal-600 font-medium py-2">Change</span>
                    </div>
                    

                    {/* Upload box */}
                    <label className="flex items-center justify-center bg-gray-100 h-20 rounded-xl px-6 py-4 cursor-pointer shadow-sm">
                      {/* File name */}
                      <div className=''>
                        <span className="text-gray-500 ">Business.jpeg</span>

                      </div>
                      

                      {/* Change text */}
                      

                      {/* Hidden input */}
                      <input
                        type="file"
                        className="hidden"
                        accept="image/*,.pdf"
                      />
                    </label>

                    <p className="text-sm text-teal-600 mb-2 py-2">Add ID card</p>
                  </div>

                  <div className='flex gap-8 my-8'>
                  <button className="border px-8 py-4 w-[14vw] rounded-xl bg-white text-[rgba(23,99,112,1)]">Cancel</button>
                  <button className="border px-8 py-4 w-[14vw] rounded-xl bg-[rgba(23,99,112,1)] text-white">Save Changes</button>
                </div>
                </div>
              </div>
            )}

            {activeTab === 'bank' && (
              <div>
                <p className="text-xl font-medium mb-4">Bank Details</p>
                <div className='flex items-center justify-between bg-white rounded-xl px-6 py-8 shadow-2xl' >
                  <div className='flex flex-col gap-4'>
                    <p className='text-2xl font-medium'>Noah George</p>
                    <p className='font-medium text-lg'>2357920125 - FCMB</p>
                  </div>
                  <div className='flex gap-4'>
                    <img src={edit} alt="edit" />
                    <img src={del} alt="del" />
                  </div>

                </div>
              </div>
            )}

            {activeTab === 'password' && (
              <div>
                <p className="text-xl font-medium mb-4">Change Password</p>

                <div className="relative w-lg">
                  <p className='text-sm pb-2'>Old Password</p>
                  <input
                    type={show ? "text" : "password"}
                    className="h-12 bg-gray-100 w-full px-4 pr-12 rounded-md"
                  />

                  <span
                    onClick={handleClick}
                    className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-gray-600 hover:text-green-600 duration-300"
                  >
                    {show ? <FaRegEyeSlash /> : <FaRegEye />}
                  </span>
                </div>

                <div className="relative w-lg my-6">
                  <p className='text-sm pb-2'>New Password</p>
                  <input
                    type={show ? "text" : "password"}
                    className="h-12 bg-gray-100 w-full px-4 pr-12 rounded-md"
                  />

                  <span
                    onClick={handleClick}
                    className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-gray-600 hover:text-green-600 duration-300"
                  >
                    {show ? <FaRegEyeSlash /> : <FaRegEye />}
                  </span>
                </div>


                <div className="relative w-lg">
                  <p className='text-sm pb-2'>Confirm Password</p>
                  <input
                    type={show ? "text" : "password"}
                    className="h-12 bg-gray-100 w-full px-4 pr-12 rounded-md"
                  />

                  <span
                    onClick={handleClick}
                    className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-gray-600 hover:text-green-600 duration-300"
                  >
                    {show ? <FaRegEyeSlash /> : <FaRegEye />}
                  </span>
                </div>

                <div className='flex gap-8 my-8'>
                  <button className="border px-8 py-4 w-[14vw] rounded-xl bg-white text-[rgba(23,99,112,1)]">Cancel</button>
                  <button className="border px-8 py-4 w-[14vw] rounded-xl bg-[rgba(23,99,112,1)] text-white">Save Changes</button>
                </div>
              

                
              </div>
            )}

            {activeTab === 'notification' && (
              <div className='flex flex-col'>
                <p className="text-xl font-medium mb-4">Notification Type</p>
                <p className='py-4'>Set the kind of notification you would like to receive</p>

                <div className='flex gap-4'>
                  <input type="checkbox" className='accent-[rgba(23,99,112,1)]'/>
                  <p>Email only</p>
                </div>

                <div className='flex gap-4'>
                  <input type="checkbox" className='accent-[rgba(23,99,112,1)]'/>
                  <p>SMS</p>
                </div>

                <div className='flex gap-8 my-8'>
                  <button className="border px-8 py-4 w-[14vw] rounded-xl bg-white text-[rgba(23,99,112,1)]">Cancel</button>
                  <button className="border px-8 py-4 w-[14vw] rounded-xl bg-[rgba(23,99,112,1)] text-white">Save Changes</button>
                </div>
              </div>
            )}

          </div>

        </div>
      </div>
    </div>
  )
}

export default Account
