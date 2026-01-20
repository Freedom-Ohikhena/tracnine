import React from 'react'
import Nav from './Nav'
import Nav2 from './Nav2'
import naira from './naira.png'
import image from './image.png'
import line from './FrameL.png'
const Gadgets = () => {
  return (
    <div>
      <div className='flex'>
      <Nav/>
      
        <div className='ml-[20vw] w-[80vw] flex flex-col'>
          <Nav2/>
          
          <div className='w-[50vw] flex flex-col m-auto justify-center items-center pt-24'>
            <p className='text-gray-500 font-bold text-3xl my-8'>Upload a Gadget</p>
            <div>
            <p className='pb-2'>Name</p>
            <input type="text" className='h-12 bg-gray-100 w-[30vw] p-4 rounded-md'/>
            </div>

            <div>
              <p className='pt-4 pb-2'>Gadget type</p>
              <select name="" id="" className='h-12 bg-gray-100 w-[30vw] px-4 rounded-md'>
                <option value="">Mobile</option>
                <option value="">Tablets/Ipads</option>
                <option value="">Laptop</option>
              </select>
              
            </div>

            <div className='w-[30vw]'>
              <p className='pb-2 pt-4'>Price</p>
              <div className='flex gap-4'>
              <div className='w-[6vw] h-12 rounded-md bg-gray-100 flex justify-center items-center'>
                <img src={naira} alt="naira"/>
              </div>
              <input type="number" className='h-12 bg-gray-100 w-[26vw] p-4 rounded-md'/>

              </div>
              
              <div className='pt-4'> 
                <p className='pb-2'>Type Tag</p>

                <div className='flex justify-between text-sm text-gray-500'>
                <div className='flex gap-2 border border-gray-200 py-4 px-6 rounded-md'>
                  <input type="radio" className='w-5 accent-[rgba(23,99,112,1)]'/> <p>New</p>
                </div>
                <div className='flex gap-2 border border-gray-200 py-4 px-6 rounded-md'>
                  <input type="radio" className='w-5 accent-[rgba(23,99,112,1)]'/> <p>Used</p>

                </div>
                <div className='flex gap-2 border border-gray-200 py-4 px-6 rounded-md'>
                  <input type="radio" className='w-5 accent-[rgba(23,99,112,1)]'/> <p>Refurbished</p>

                </div>
              </div>
              </div>
              
            </div>


            <div className='w-[30vw] py-4'>
              <p className='py-4'>Images</p>

              <label className="flex items-center justify-center h-26 border-2 border border-[rgba(23,99,112,1)] rounded-md cursor-pointer hover:border-[rgba(23,99,112,1)] transition">
                <span className="text-gray-500 flex gap-4 items-center">
                  <img src={image} alt="" />
                  <p>Add Images</p>
                </span>

                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                  />
                </label>

            </div>
            

            <div>
              <p className='py-4 text-lg'>PRODUCT DETAILS</p>
              <p className='py-4'>Manufacturer</p>
              <select name="" id="" className='h-12 bg-gray-100 w-[30vw] px-4 rounded-md font-medium text-gray-600'>
                <option value="">Apple</option>
                <option value="">Samsung</option>
                <option value="">Tecno</option>
                <option value="">Lenovo</option>
                <option value="">Oppo</option>
                <option value="">Redmi</option>
                <option value="">Infinix</option>
              </select>

            </div>

            <div>
              <p className='py-4'>Model</p>
              <input type="text" className='h-12 bg-gray-100 w-[30vw] px-4 rounded-md font-medium'/>
            </div>

            <div>
              <p className='py-4'>Product Description</p>
              <textarea name="" id="" className='h-40 bg-gray-100 w-[30vw] px-4 py-2 rounded-md font-medium'></textarea>

            </div>

            <div>
              <p className='py-4'>Product Features</p>
              <textarea name="" id="" className='h-40 bg-gray-100 w-[30vw] px-4 py-2 rounded-md font-medium'></textarea>
            </div>

            <div>
              <p className='py-4'>Product Specifications</p>
              <textarea name="" id="" className='h-40 bg-gray-100 w-[30vw] px-4 py-2 rounded-md font-medium'></textarea>
              {/* <input type="text" /> */}
            </div>

            <div className='flex justify-between w-[30vw] py-8 font-bold'>
              <button className='border border-[rgba(23,99,112,1)] px-8 py-4 w-[14vw] rounded-xl text-[rgba(23,99,112,1)]'>Cancel</button>
              <button className='border border-[rgba(23,99,112,1)] px-8 py-4 w-[14vw] rounded-xl bg-[rgba(23,99,112,1)] text-white'>Upload Gadget</button>
            </div>

          </div>

          



        </div>

        <div className='mt-[25vh] mr-[3vw]'>
            <img src={line} alt="" />
          </div>
        </div>
    </div>
  )
}

export default Gadgets
