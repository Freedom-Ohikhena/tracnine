// import React from 'react'
// import wlogo from './wlogo.png'
// import dash from './grid.png'
// import gadget from './smartphone.png'
// import order from './shopping-bag.png'
// import wallet from './wallet-2.png'
// import account from './user.png'
// import logout from './logout.png'
// import { NavLink } from 'react-router-dom'

// const Nav = () => {
    
//   return (
//     <div className='bg-[rgba(23,99,112,1)] h-screen fixed left-0 top-0 w-[20vw] h-[100vh] flex flex-col justify-between py-10 '>
//         <div className='flex justify-center'><img src={wlogo} alt="logo" /></div>

        
        
//         <div className='flex flex-col gap-8 ml-8'>

//             <NavLink to='/Dashboard' exact className={({ isActive }) => isActive ? "text-[rgba(23,99,112,1)]" : ""}>
//             <div className='flex gap-4 font-medium text-white items-center'>
//                 <img src={dash} alt="dashboard" className='h-7'/>
//                 <p>Dashboard</p>
//             </div>
//             </NavLink>
            
//             <NavLink to='/Gadgetmain' className={({ isActive }) => isActive ? "text-[rgba(23,99,112,1)]" : ""}>
//                 <div className='flex gap-4 font-medium text-white items-center'>
//                 <img src={gadget} alt="gadget" className='h-7'/>
//                 <p>Gadget</p>
//             </div>

//             </NavLink>
            
            
//             <NavLink to='/Orders' className={({ isActive }) => isActive ? "text-[rgba(23,99,112,1)]" : ""}>
//                 <div className='flex gap-4 font-medium text-white items-center'>
//                 <img src={order} alt="order" className='h-7'/>
//                 <p>Orders</p>
//             </div>
//             </NavLink>
            

//             <NavLink to='/Wallet' className={({ isActive }) => isActive ? "text-[rgba(23,99,112,1)]" : ""}>
//                 <div className='flex gap-4 font-medium text-white items-center'>
//                 <img src={wallet} alt="wallet" className='h-7'/>
//                 <p>Wallet</p>
//             </div>

//             </NavLink>
            
//             <NavLink to='/Account' className={({ isActive }) => isActive ? "text-[rgba(23,99,112,1)]" : ""}>
//                 <div className='flex gap-4 font-medium text-white items-center'>
//                 <img src={account} alt="account" className='h-7'/>
//                 <p>Acount</p>
//             </div>

//             </NavLink>
            
//         </div>


//         <NavLink to='/Login' className={({ isActive }) => isActive ? "text-[rgba(23,99,112,1)]" : ""}>
//         <div className='flex justify-center bg-white mx-8 rounded-lg p-4'>
//             <button className='flex gap-4 text-[rgba(140,8,30,1)] font-medium '>Log Out
//                 <img src={logout} alt="logout" />
//             </button>
//         </div>
//         </NavLink>
        
        
        
      
//     </div>
//   )
// }

// export default Nav



import React from 'react'
import wlogo from './wlogo.png'
import dash from './grid.png'
import dashW from './dashW.png'
import gadget from './smartphone.png'
import gadgetW from './gadgetW.png'
import order from './shopping-bag.png'
import orderW from './orderW.png'
import wallet from './wallet-2.png'
import walletW from './walletW.png'
import account from './user.png'
import accountW from './accW.png'
import logout from './logout.png'
import { NavLink } from 'react-router-dom'
import yel from './yel.png'

const Nav = () => {
  const linkClass = ({ isActive }) =>
    `flex gap-4 font-medium items-center pl-4 py-2 rounded relative
     ${isActive
       ? 'border-l-4 border-white text-[rgba(23,99,112,1)] bg-white'
       : 'text-white'}`

  return (
    <div className='bg-[rgba(23,99,112,1)] fixed left-0 top-0 w-[20vw] h-screen flex flex-col justify-between py-10'>

      <div className='flex justify-center'>
        <img src={wlogo} alt="logo" />
      </div>

      <div className='flex flex-col gap-8'>

        <NavLink to="/Dashboard">
          {({ isActive }) => (
            <div className={linkClass({ isActive })}>
              <img src={isActive ? dashW : dash} className="h-8" />
              <p>Dashboard</p>
              {isActive && (
                <img src={yel} className="absolute right-4 top-1/2 -translate-y-1/2 h-5" />
              )}
            </div>
          )}
        </NavLink>

        <NavLink to="/Gadgetmain">
          {({ isActive }) => (
            <div className={linkClass({ isActive })}>
              <img src={isActive ? gadgetW : gadget} className="h-8" />
              <p>Gadget</p>
              {isActive && (
                <img src={yel} className="absolute right-4 top-1/2 -translate-y-1/2 h-5" />
              )}
            </div>
          )}
        </NavLink>

        <NavLink to="/Orders">
          {({ isActive }) => (
            <div className={linkClass({ isActive })}>
              <img src={isActive ? orderW : order} className="h-8" />
              <p>Orders</p>
              {isActive && (
                <img src={yel} className="absolute right-4 top-1/2 -translate-y-1/2 h-5" />
              )}
            </div>
          )}
        </NavLink>

        <NavLink to="/Wallet">
          {({ isActive }) => (
            <div className={linkClass({ isActive })}>
              <img src={isActive ? walletW : wallet} className="h-8" />
              <p>Wallet</p>
              {isActive && (
                <img src={yel} className="absolute right-4 top-1/2 -translate-y-1/2 h-5" />
              )}
            </div>
          )}
        </NavLink>

        <NavLink to="/Account">
          {({ isActive }) => (
            <div className={linkClass({ isActive })}>
              <img src={isActive ? accountW : account} className="h-8" />
              <p>Account</p>
              {isActive && (
                <img src={yel} className="absolute right-4 top-1/2 -translate-y-1/2 h-5" />
              )}
            </div>
          )}
        </NavLink>

      </div>

      <NavLink to="/Login">
        <div className='flex justify-center bg-white mx-8 rounded-lg p-4'>
          <button className='flex gap-4 text-[rgba(140,8,30,1)] font-medium'>
            Log Out
            <img src={logout} alt="logout" />
          </button>
        </div>
      </NavLink>

    </div>
  )
}

export default Nav
