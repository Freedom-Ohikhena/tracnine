import React from 'react'
import Nav from './Nav'
import Nav2 from './Nav2'
import send from './send.png'
import { useNavigate } from "react-router-dom";

const Help = () => {
  const navigate = useNavigate();
  return (
    <div className="flex bg-gray-100 min-h-screen overflow-x-hidden">
      <Nav/>

      {/* MAIN CONTENT */}
      <div className="ml-[20vw] flex-1 flex flex-col">
        <Nav2/>
        

        {/* CENTER CONTAINER */}
        <div className="flex justify-center mt-24">
          <div className="w-[60vw] flex flex-col justify-center bg-white px-8 py-6 rounded-lg">
            <div className='flex justify-center'>
              <div className='w-[30vw]'>
                

                <div className='flex justify-between'>
                  <div className='text-[rgba(23,99,112,1)] border-b-2 px-20 pb-2 text-lg'>Customer Support</div>
                  
                  <div className='text-lg'
                  onClick={() => navigate('/Faq')}>
                    FAQs</div>
                </div>

                <div className='flex justify-center w-[30vw] font-bold pt-8 pb-4'>
                  <p>How may we be of help?</p>
                </div>

                <div>
                  <p className='py-4'>Select the required service</p>
                  <div className='flex gap-8'>
                    <div className='flex gap-2 border border-gray-200 py-4 px-6 rounded-md w-84'>
                      <input type="radio" className='w-5 accent-[rgba(23,99,112,1)]'/> <p>Gadget store</p>
                    </div>

                    <div className='flex gap-2 border border-gray-200 py-4 px-6 rounded-md w-84'>
                      <input type="radio" className='w-5 accent-[rgba(23,99,112,1)] border-[rgba(23,99,112,1)]'/> <p>Delivery</p>
                    </div>


                  </div>
                </div>


                <div>
                  <p className='py-4'>Inquiry category</p>
                  <select name="" id="" className='h-12 border border-gray-200  w-[30vw] px-4 rounded-md font-medium text-gray-600'>
                    <option value="">Select inquiry category</option>
                    <option value="">Samsung</option>
                    <option value="">Tecno</option>
                    <option value="">Lenovo</option>
                    <option value="">Oppo</option>
                    <option value="">Redmi</option>
                    <option value="">Infinix</option>
                  </select>
                </div>

                <div>
                  <p className='py-4 text-sm'>Message</p>
                  <textarea name="" id="" className='h-40 border border-gray-200  w-[30vw] px-4 py-2 rounded-md font-medium' placeholder='Type your message'></textarea>
                  {/* <input type="text" /> */}
                </div>

                {/* <div className='flex justify-center items-center bg-[rgba(23,99,112,1)] text-white '>
                  <img src={send} alt="send" />
                  <p>Send</p>
                </div> */}

                <div className='flex justify-center py-8'>
                  <div className='bg-[rgba(23,99,112,1)] text-white flex items-center justify-center py-4 px-12 rounded-lg gap-2'>
                    <img src={send} alt="send" />
                    <button>Send</button>

                  </div>
                  

                </div>
                

              </div>
            </div>


          </div>
        </div>

      </div>
    </div>
  )
}

export default Help
