import React from 'react'
import Nav from './Nav'
import Nav2 from './Nav2'
import gmobile from './gmobile.png'
import gorder from './gorder.png'
import gwallet from './gwallet.png'
import delivered from './delivered.png'
import ongoing from './ongoing.png'
import phone from './phone.png'
import tv from './tv.png'
import ltag from './ltag.png'
import ptag from './ptag.png'
import arrow from './arrow-right.png'

const Dashboard = () => {
  return (
    <div className="flex bg-gray-100 min-h-screen overflow-x-hidden">
      <Nav/>
      <div className="flex-1 ml-[20vw] flex flex-col">
        <Nav2/>

        <div className="px-8 py-24 flex gap-12 w-[80vw]">

          <div className='w-[60vw]'>
            
            <div className='flex justify-between mb-8'>

              <div className='bg-white px-4 py-2 rounded-lg'>
                <div className='flex items-center gap-2'>
                <img src={gwallet} alt="wallet" />
                <p className='text-gray-600'>Available Balance</p>
                </div>

                <p className='text-2xl font-medium my-2'>₦300,000.00</p>
                <p className='text-xs text-gray-600'>Total Available Balance</p>
              </div>

              <div className='bg-white px-4 py-2 rounded-lg'>
                <div className='flex items-center gap-2'>
                <img src={gmobile} alt="wallet" />
                <p className='text-gray-600'>Available Balance</p>
                </div>

                <p className='text-2xl font-medium my-2'>₦300,000.00</p>
                <p className='text-xs text-gray-600'>Total Available Balance</p>
              </div>

              <div className='bg-white px-4 py-2 rounded-lg'>
                <div className='flex items-center gap-2'>
                <img src={gorder} alt="wallet" />
                <p className='text-gray-600'>Available Balance</p>
                </div>

                <p className='text-2xl font-medium my-2'>₦300,000.00</p>
                <p className='text-xs text-gray-600'>Total Available Balance</p>
              </div>

            </div>
            

            <div className='flex flex-col bg-white'>
              <div className='flex items-center justify-between  px-4 py-6 my- rounded-lg'>
                <p className='font-medium text-gray-500 text-lg'>Latest Orders</p>
                <div className='flex items-center gap-4'>
                  <p className='text-gray-500'>Data updates every 1 hour</p>
                  <button className='bg-[rgba(23,99,112,1)] w-36 justify-center text-sm py-2 text-white font-medium rounded-md'
              onClick={() => navigate('')}>View all orders</button>
                </div>
                
              </div>
              

              
              <div>
                {/* TABLE HEADER */}
                <div className="grid grid-cols-4 bg-gray-200 h-14 px-4 text-gray-400 text-sm font-medium items-center">
                  <p>Billing name</p>
                  <p>Amount</p>
                  <p>Date</p>
                  <p>Status</p>
                </div>

                {/* TABLE BODY */}
                {DashInfo1.map((d, index) => (
                  <div
                    key={index}
                    className={`grid grid-cols-4 items-center px-4 py-4 text-sm
                      ${index % 2 === 0 ? "bg-white" : "bg-white"}
                    `}
                  >
                    {/* Billing name */}
                    <p>{d.name}</p>

                    {/* Amount */}
                    <p className="text-gray-400">{d.amount}</p>

                    {/* Date */}
                    <div>
                      <p>{d.date}</p>
                      <p className="text-gray-400 text-xs">{d.time}</p>
                    </div>

                    {/* Status */}
                    <img src={d.status} alt="status" className="w-16" />
                  </div>
                ))}
              </div>

            </div>

          </div>

          <div className='flex flex-col gap-6'>
            <div className='w-[25vw] h-[55vh] rounded-lg bg-white py-2 px-6'>
            <div className='flex justify-between items-center my-4'>
              <p className='text-xl font-medium text-gray-500'>Pending Orders</p>
              <div className='flex items-center gap-2 text-sm text-[rgba(23,99,112,1)]'>
                <p className='font-medium'>View all</p>
                <img src={arrow} alt="arrow" />
              </div>
            </div>
            {orders.map((d,index)=>(
              <div className='flex justify-between py-2 my-2 items-cente text-sm'>
                <div className='flex gap-2'>
                <div className=''>
                  <img src={d.imagep} alt="image" className='h-10'/>
                </div>
                <div className='flex flex-col gap-1'>
                  <p>{d.namep}</p>
                  <p className='text-xs text-gray-500'>By: {d.byp}</p>
                </div>
                </div>


                <div>
                  <img src={d.statusp} alt="status" className='h-6'/>
                </div>
              </div>

            ))}

            </div>
            

            <div className='w-[25vw] h-[55vh] rounded-lg bg-white py-2 px-6'>
            <div className='flex justify-between items-center my-4'>
              <p className='text-xl font-medium text-gray-500'>Last Orders</p>
              <div className='flex items-center gap-2 text-sm text-[rgba(23,99,112,1)]'>
                <p className='font-medium'>View all</p>
                <img src={arrow} alt="arrow" />
              </div>
            </div>
            {orders.map((d,index)=>(
              <div className='flex justify-between py-2 my-2 items-cente text-sm'>
                <div className='flex gap-2'>
                <div className=''>
                  <img src={d.imagel} alt="image" className='h-10'/>
                </div>
                <div className='flex flex-col gap-1'>
                  <p>{d.namel}</p>
                  <p className='text-xs text-gray-500'>By: {d.byl}</p>
                </div>
                </div>


                <div>
                  <img src={d.statusl} alt="status" className='h-6'/>
                </div>
              </div>

            ))}

            </div>



          </div>
          

        </div>


      </div>
      
    </div>
  )
}

export default Dashboard


export const DashInfo1 =[
  {
    name: "John Doe",
    amount: '10,000',
    date: "1/12/2028",
    status: ongoing
  },
  {
    name: "John Doe",
    amount: '10,000',
    date: "1/12/2028",
    status: delivered
  },
  {
    name: "John Doe",
    amount: '10,000',
    date: "1/12/2028",
    status: ongoing
  },
  {
    name: "John Doe",
    amount: '10,000',
    date: "1/12/2028",
    status: delivered
  },
  {
    name: "John Doe",
    amount: '10,000',
    date: "1/12/2028",
    status: ongoing
  },
  {
    name: "John Doe",
    amount: '10,000',
    date: "1/12/2028",
    status: delivered
  },

]

export const orders =[
  {
    namep: 'Iphone 14 & 6 more items',
    namel: 'LG TV & 7 more items',
    imagep: phone,
    imagel: tv,
    statusp: ptag,
    statusl: ltag,
    byp: 'Abraham Anwuli',
    byl: 'Udeme Usisa'
  },
  {
    namep: 'Iphone 14 & 6 more items',
    namel: 'LG TV & 7 more items',
    imagep: phone,
    imagel: tv,
    statusp: ptag,
    statusl: ltag,
    byp: 'Abraham Anwuli',
    byl: 'Udeme Usisa'
  },
  {
    namep: 'Iphone 14 & 6 more items',
    namel: 'LG TV & 7 more items',
    imagep: phone,
    imagel: tv,
    statusp: ptag,
    statusl: ltag,
    byp: 'Abraham Anwuli',
    byl: 'Udeme Usisa'
  },
  {
    namep: 'Iphone 14 & 6 more items',
    namel: 'LG TV & 7 more items',
    imagep: phone,
    imagel: tv,
    statusp: ptag,
    statusl: ltag,
    byp: 'Abraham Anwuli',
    byl: 'Udeme Usisa'
  },
  {
    namep: 'Iphone 14 & 6 more items',
    namel: 'LG TV & 7 more items',
    imagep: phone,
    imagel: tv,
    statusp: ptag,
    statusl: ltag,
    byp: 'Abraham Anwuli',
    byl: 'Udeme Usisa'
  },
]