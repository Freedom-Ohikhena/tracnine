import React from 'react'
import Nav from './Nav'
import Nav2 from './Nav2'
import { useNavigate } from "react-router-dom";
import down from './down.png'



const Faq = () => {
    const navigate = useNavigate();
  return (
    <div className="flex bg-gray-100 min-h-screen overflow-x-hidden">
        <Nav/>
        <div className="ml-[20vw] flex-1 flex flex-col">
            <Nav2/>


            <div className="flex justify-center mt-24">
                      <div className="w-[60vw] flex flex-col justify-center bg-white px-8 py-6 my-8 rounded-lg">
                        <div className='flex justify-center'>
                          <div className='w-[30vw]'>
                            
                            <div className='flex justify-between'>
                              <div className='text-lg'
                              onClick={() => navigate('/Help')}>
                                Customer Support</div>
                              
                              <div className='text-lg text-[rgba(23,99,112,1)] px-20 border-b-2 pb-2'>
                                FAQs</div>
                            </div>

                            <div className='flex justify-between pt-18 pb-6'>
                                <p className='text-[rgba(23,99,112,1)] px-10 border-b-2 pb-2'>All</p>
                                <p>Gadget store</p>
                                <p>Delivery</p>
                            </div>

                            <div>
                                <div className='flex items-center justify-between border-b-2 border-gray-200 py-4 text-sm'>
                                    <p>How can i track my order?</p>
                                    <img src={down} alt="down" />
                                </div>

                                <div className='flex items-center justify-between border-b-2 border-gray-200 py-4 text-sm'>
                                    <p>Can I use both delivery and Gadget 
                                        <br />store service at once?</p>
                                    <img src={down} alt="down" />
                                </div>

                                <div className='flex items-center justify-between border-b-2 border-gray-200 py-4 text-sm'>
                                    <p>How can i track my order?</p>
                                    <img src={down} alt="down" />
                                </div>

                                 <div className='flex items-center justify-between border-b-2 border-gray-200 py-4 text-sm'>
                                    <p>Can I use both delivery and Gadget 
                                        <br />store service at once?</p>
                                    <img src={down} alt="down" />
                                </div>

                                <div className='flex items-center justify-between border-b-2 border-gray-200 py-4 text-sm'>
                                    <p>How can i track my order?</p>
                                    <img src={down} alt="down" />
                                </div>

                                 <div className='flex items-center justify-between border-b-2 border-gray-200 py-4 text-sm'>
                                    <p>Can I use both delivery and Gadget 
                                        <br />store service at once?</p>
                                    <img src={down} alt="down" />
                                </div>

                                <div className='flex items-center justify-between border-b-2 border-gray-200 py-4 text-sm'>
                                    <p>How can i track my order?</p>
                                    <img src={down} alt="down" />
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

export default Faq
