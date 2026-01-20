import React from 'react'
import { useLocation } from "react-router-dom";
import noti from './icon.png'
import Help from './Help';
import conclase from './conclase.png'
import { useNavigate } from "react-router-dom";

// import conclase from './conclase.png'

const Nav2 = () => {
    const location = useLocation();

    const navigate = useNavigate();

    const pageTitles = {
    "/": "Dashboard",
    "/Gadgets": "Gadgets",
    "/Orders": "Orders",
    "/Wallet": "Wallet",
    "/Account": "Account",
  };

  const currentTitle = pageTitles[location.pathname] || "";

  return ( 
    <div className='fixed top-0 left-[20vw] h-[10vh] w-[80vw] flex items-center justify-between px-8 bg-white border-b-2 border-gray-300 z-20'>
        <div className=''>
            <h1 className="text-gray-600 text-lg">{currentTitle}</h1>
        </div>

        <div>
            <p className="text-gray-600 flex gap-2">Do you need any help?
                <p className='text-[rgba(23,99,112,1)] border-b border-b-2 cursor-pointer'
                onClick={() => navigate('/Help')}>click here</p>
            </p>
        </div>

        <div className='flex gap-4'>
            <img src={noti} alt="noti" />

            <div className='bg-[rgba(243,251,252,1)] flex items-center gap-2 px-4 rounded-xl py-1'
            onClick={() => navigate('/Account')}>
                <img src={conclase} alt="conclase" />
                <p className='text-[rgba(23,99,112,1)] font-medium'>Conclase</p>

            </div>
            


        </div>
      
    </div>
  )
}

export default Nav2
