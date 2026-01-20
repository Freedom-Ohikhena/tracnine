import React from 'react'
import Nav from './Nav'
import Nav2 from './Nav2'
import { useParams } from "react-router-dom";
import phones from './phoness.png'

const Orderinfopp = () => {

    const { gadgetName } = useParams();
  return (
    <div className="flex bg-gray-100 min-h-screen overflow-x-hidden">
        <Nav/>
        <div className="flex-1 ml-[20vw] flex flex-col">
            <Nav2/>
            <div  className="px-8 py-24  max-w-full flex justify-center">



                <div className='bg-white w-[45vw] p-8 flex flex-col items-cente'>
                <img src={phones} alt="" className='w-140'/>

                <div className='mt-8'>
                <p className='font-bold text-2xl'>Apple <span>{gadgetName}</span> 6.1'' 6GB RAM 256GB 
                <br />ROM Nano SIM - Blue</p>
                </div>

                <div className='flex gap-10 mt-2 mb-8'>
                    <div className='flex flex-col gap-2 mt-8'>
                        <p>Brand: </p>
                        <p>Gadget store: </p>
                        <p>Tag: </p>
                        <p>Quantity: </p>
                        <p>Date Ordered: </p>
                        <p>Delivery status: </p>
                        <p>Expected Del. Date:</p>
                    </div>

                    <div className='flex flex-col gap-2 mt-8'>
                        <p>Apple</p>
                        <p>Conclase</p>
                        <p>New</p>
                        <p>3</p>
                        <p>12-02-2014</p>
                        <p className='text-[rgba(23,99,112,1)]'>Ongoing</p>
                        <p>2-02-2014</p>
                    </div>
                </div>

                <div className='bg-gray-100 rounded-lg w-[35vw] flex flex-col p-8'>
                    <p className='text-xs text-gray-600 font-medium py-4'>PRODUCT DETAILS</p>
                    <p>{gadgetName} <span>has the same superspeedy chip that's in iPhone 13 Pro. A15 Bionic, with a 5‑core GPU, powers all the latest features and makes graphically intense ...</span></p>

                    <div className='mt-8'>
                        <p>Specifications:</p>
                        <p>Screen size: <span>6.7 inch display</span></p>
                        <p>Sim Type: <span>Dual Nano Sim</span></p>
                        <p>Ram: <span>6gb</span></p>
                        <p>Rom: <span>256gb</span></p>
                    </div>

                    <div className='mt-8'>
                        <p>Features</p>
                        <p>5g network</p>
                        <p>4323mAh Battery - up to 16hrs</p>
                        <p>IOS16</p>

                    </div>

                </div>

                </div>

            </div>
        </div>
      
    </div>
  )
}

export default Orderinfopp
