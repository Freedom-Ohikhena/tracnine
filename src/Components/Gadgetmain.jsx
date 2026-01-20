// import React from 'react'
// import Nav from './Nav'
// import Nav2 from './Nav2'
// import glass from './magnifyingglass.png'
// import used from './used.png'
// import newl from './new.png'
// import refurbished from './refurbished.png'
// import active from './active.png'
// import disabled from './disabled.png'



// const Gadgetmain = () => {
//   return (
//     <div>
//         <div className='flex bg-gray-100 '>
//         <Nav/>
//         <div className='ml-[20vw] w-[80vw] flex flex-col'>
//             <Nav2/>
//             <div className='w-[50vw] flex flex-col pt-24 min-h-screen'>
//                 <div>
//                     <div className='flex items-center justify-between w-[80vw] px-8'>
//                         <div className='flex w-[55vw] gap-8'>
//                         <div className='w-[13vw] flex flex-col items-center bg-white py-8 px-2 text-xs gap-2 rounded-xl'>
//                             <p className='text-3xl font-medium'>1,059</p>
//                             <p className='text-gray-500'>Total Available Gadgets</p>
//                         </div>
//                         <div className='w-[13vw] flex flex-col items-center bg-white py-8 px-2 text-xs gap-2 rounded-xl'>
//                             <p className='text-3xl font-medium'>500</p>
//                             <p className='text-gray-500'>Mobile Gadgets</p>
//                         </div>
//                         <div className='w-[13vw] flex flex-col items-center bg-white py-8 px-2 text-xs gap-2 rounded-xl'>
//                             <p className='text-3xl font-medium'>450</p>
//                             <p className='text-gray-500'>Computer Gadgets</p>
//                         </div>
//                         <div className='w-[13vw] flex flex-col items-center bg-white py-8 px-2 text-sm gap-2 rounded-xl'>
//                             <p className='text-3xl font-medium'>450</p>
//                             <p className='text-gray-500'>Other Gadgets</p>
//                         </div>
//                         </div>

//                         <div className=''>
//                             <button className='border border-[rgba(23,99,112,1)] px-8 py-4 w-[14vw] rounded-xl bg-[rgba(23,99,112,1)] text-white'>Upload new gadget</button>
//                         </div>

                        
                        
//                     </div>

//                     <div className='mt-8 flex gap-8 px-8 w-[80vw]'>

//                         <div className="relative">
//                             <img src={glass} alt="glass" className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
//                             <input type="search" 
//                             placeholder='Name, gadget, price, e.t.c.'
//                              className="w-[25vw] h-13 pl-12 pr-4 rounded-md border border-gray-400"/>

//                         </div>
                        

//                         <div className='flex items-center gap-4 border border-gray-400 w-[15vw] px-4 h-13 rounded-md'>
//                             <p className='text-gray-400'>Sort by:</p>
//                         <select name="" id="" className='border-hidden outline-none'>
//                             <option value="">None</option>
//                             <option value="">Name</option>
//                             <option value="">Price</option>
//                             <option value="">Storage space</option>
//                             <option value="">Quality</option>

//                         </select>
//                         </div>

//                         <div className='flex items-center gap-4 border border-gray-400 w-[15vw] px-4 h-13 rounded-md'>
//                             <p className='text-gray-400'>Filter by:</p>
//                         <select name="" id="" className='border-hidden outline-none'>
//                             <option value="">None</option>
//                             <option value="">Name</option>
//                             <option value="">Price</option>
//                             <option value="">Storage space</option>
//                             <option value="">Quality</option>

//                         </select>
//                         </div>
                        
//                     </div>
                    

//                     <div className="w-full max-w-[80vw] mx-auto mt-8 overflow-x-hidden">

//   {/* ===== TABLE HEADER ===== */}
//   <div className="grid grid-cols-6 bg-[rgba(23,99,112,1)] text-white text-xs font-semibold">
//     {[
//       "Name",
//       "Manufacturer",
//       "Price (₦)",
//       "Tag",
//       "Units",
//       "Status",
//     ].map((title, index) => (
//       <div
//         key={index}
//         className="px-4 py-4 text-center border-r border-white last:border-r-0"
//       >
//         {title}
//       </div>
//     ))}
//   </div>

//   {/* ===== TABLE ROWS ===== */}
//   {GadgetInfo.map((d, index) => (
//     <div
//       key={index}
//       className={`grid grid-cols-6 items-center text-sm
//         ${index % 2 === 0 ? "bg-blue-50" : "bg-white"}
//       `}
//     >
//       <div className="px-4 py-4 text-center border-r border-white">
//         {d.name}
//       </div>

//       <div className="px-4 py-4 text-center border-r border-white">
//         {d.manufacutrer}
//       </div>

//       <div className="px-4 py-4 text-center border-r border-white">
//         ₦{d.price}
//       </div>

//       <div className="px-4 py-4 flex justify-center border-r border-white">
//         <img src={d.tag} alt="tag" className="h-5" />
//       </div>

//       <div className="px-4 py-4 text-center border-r border-white">
//         {d.unit}
//       </div>

//       <div className="px-4 py-4 flex justify-center">
//         <img src={d.status} alt="status" className="h-5" />
//       </div>
//     </div>
//   ))}

// </div>


                    


//                 </div>

//             </div>
//         </div>
//         </div>
//     </div>
//   )
// }

// export default Gadgetmain   


import React from 'react'
import Nav from './Nav'
import Nav2 from './Nav2'
import glass from './magnifyingglass.png'
import used from './used.png'
import newl from './new.png'
import refurbished from './refurbished.png'
import active from './active.png'
import disabled from './disabled.png'

const Gadgetmain = () => {
  return (
    <div className="flex bg-gray-100 min-h-screen overflow-x-hidden">
      {/* Sidebar */}
      <Nav />

      {/* Main Content */}
      <div className="ml-[20vw] w-[80vw] flex flex-col">
        <Nav2 />

        <div className="w-full flex flex-col pt-24 px-8">
          {/* ===== STATS ===== */}
          <div className="flex items-center justify-between w-full">
            <div className="flex gap-8">
              <div className="w-[13vw] flex flex-col items-center bg-white py-8 text-xs gap-2 rounded-xl">
                <p className="text-3xl font-medium">1,059</p>
                <p className="text-gray-500">Total Available Gadgets</p>
              </div>

              <div className="w-[13vw] flex flex-col items-center bg-white py-8 text-xs gap-2 rounded-xl">
                <p className="text-3xl font-medium">500</p>
                <p className="text-gray-500">Mobile Gadgets</p>
              </div>

              <div className="w-[13vw] flex flex-col items-center bg-white py-8 text-xs gap-2 rounded-xl">
                <p className="text-3xl font-medium">450</p>
                <p className="text-gray-500">Computer Gadgets</p>
              </div>

              <div className="w-[13vw] flex flex-col items-center bg-white py-8 text-xs gap-2 rounded-xl">
                <p className="text-3xl font-medium">450</p>
                <p className="text-gray-500">Other Gadgets</p>
              </div>
            </div>

            <button className="border px-8 py-4 w-[14vw] rounded-xl bg-[rgba(23,99,112,1)] text-white">
              Upload new gadget
            </button>
          </div>

          {/* ===== FILTERS ===== */}
          <div className="mt-8 flex gap-6">
            <div className="relative w-[25vw]">
              <img
                src={glass}
                alt="glass"
                className="absolute left-4 top-1/2 -translate-y-1/2 w-4"
              />
              <input
                type="search"
                placeholder="Name, gadget, price, etc."
                className="w-full h-12 pl-12 pr-4 rounded-md border border-gray-400"
              />
            </div>

            <div className="flex items-center gap-2 border border-gray-400 px-4 h-12 rounded-md">
              <p className="text-gray-400">Sort by:</p>
              <select className="outline-none bg-transparent">
                <option>None</option>
                <option>Name</option>
                <option>Price</option>
                <option>Storage space</option>
                <option>Quality</option>
              </select>
            </div>

            <div className="flex items-center gap-2 border border-gray-400 px-4 h-12 rounded-md">
              <p className="text-gray-400">Filter by:</p>
              <select className="outline-none bg-transparent">
                <option>None</option>
                <option>Name</option>
                <option>Price</option>
                <option>Storage space</option>
                <option>Quality</option>
              </select>
            </div>
          </div>

          {/* ===== TABLE ===== */}
          <div className="w-full mt-8">
            {/* Header */}
            <div className="grid grid-cols-6 bg-[rgba(23,99,112,1)] text-white text-xs font-semibold">
              {["Name", "Manufacturer", "Price (₦)", "Tag", "Units", "Status"].map(
                (title, index) => (
                  <div
                    key={index}
                    className="px-4 py-4 text-center border-r border-white last:border-r-0"
                  >
                    {title}
                  </div>
                )
              )}
            </div>

            {/* Rows */}
            {GadgetInfo.map((d, index) => (
              <div
                key={index}
                className={`grid grid-cols-6 items-center text-sm
                  ${index % 2 === 0 ? "bg-blue-50" : "bg-white"}
                `}
              >
                <div className="px-4 py-4 text-center border-r border-white">
                  {d.name}
                </div>

                <div className="px-4 py-4 text-center border-r border-white">
                  {d.manufacutrer}
                </div>

                <div className="px-4 py-4 text-center border-r border-white">
                  ₦{d.price}
                </div>

                <div className="px-4 py-4 flex justify-center border-r border-white">
                  <img src={d.tag} alt="tag" className="h-5" />
                </div>

                <div className="px-4 py-4 text-center border-r border-white">
                  {d.unit}
                </div>

                <div className="px-4 py-4 flex justify-center">
                  <img src={d.status} alt="status" className="h-5" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Gadgetmain





export const GadgetInfo =[
    {
        name: "iphone 11",
        manufacutrer: "Apple",
        price: "250,000",
        tag: used,
        unit: "130",
        status: active

    },
    {
        name: "iphone 13",
        manufacutrer: "Apple",
        price: "430,000",
        tag: newl,
        unit: "80",
        status: active
    },
    {
        name: "iphone XR",
        manufacutrer: "Apple",
        price: "130,000",
        tag: refurbished,
        unit: "102",
        status: disabled
    },
    {
        name: "iphone 13",
        manufacutrer: "Apple",
        price: "430,000",
        tag: newl,
        unit: "80",
        status: active
    },
    {
        name: "iphone 15",
        manufacutrer: "Apple",
        price: "930,000",
        tag: used,
        unit: "80",
        status: disabled
    },
    {
        name: "iphone 13",
        manufacutrer: "Apple",
        price: "430,000",
        tag: newl,
        unit: "80",
        status: active
    },
     {
        name: "iphone 13",
        manufacutrer: "Apple",
        price: "430,000",
        tag: newl,
        unit: "80",
        status: active
    },
     {
        name: "iphone 13",
        manufacutrer: "Apple",
        price: "430,000",
        tag: newl,
        unit: "80",
        status: active
    },
    {
        name: "iphone XR",
        manufacutrer: "Apple",
        price: "130,000",
        tag: refurbished,
        unit: "102",
        status: disabled
    },
    {
        name: "iphone XR",
        manufacutrer: "Apple",
        price: "130,000",
        tag: refurbished,
        unit: "102",
        status: disabled
    },
    {
        name: "iphone XR",
        manufacutrer: "Apple",
        price: "130,000",
        tag: refurbished,
        unit: "102",
        status: disabled
    },
    {
        name: "iphone XR",
        manufacutrer: "Apple",
        price: "130,000",
        tag: refurbished,
        unit: "102",
        status: disabled
    },
    {
        name: "iphone XR",
        manufacutrer: "Apple",
        price: "130,000",
        tag: refurbished,
        unit: "102",
        status: disabled
    },
    {
        name: "iphone XR",
        manufacutrer: "Apple",
        price: "130,000",
        tag: refurbished,
        unit: "102",
        status: disabled
    },
    {
        name: "iphone XR",
        manufacutrer: "Apple",
        price: "130,000",
        tag: refurbished,
        unit: "102",
        status: disabled
    },
]