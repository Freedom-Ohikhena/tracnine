import React from 'react'
import Nav from './Nav'
import Nav2 from './Nav2'
import pending from './pending.png'
import completed from './completed.png'
import arrow from './arrow-right.png'

const WalletAll = () => {
  return (
    <div className="flex bg-gray-100 min-h-screen overflow-x-hidden">
        <Nav/>
        <div className="flex-1 ml-[20vw] flex flex-col">
            <Nav2/>
            <div className="px-8 py-24  max-w-full flex flex-col gap-8 justify-center">
                <div className='flex justify-between items-center w-[75vw] px-4 py-6 bg-white'>
                    <div className='bg-white w-[75vw] px-18 py-4'>
                                <div className='flex gap-8 text-sm font-medium pb-8 text-gray-500'>
                                <p className=''>Withdrawal history </p>
                                
                                </div>
                    
                                <div className=''>
                                    <div className='flex justify-between bg-gray-200 h-14 p-4 text-gray-400 text-sm font-medium'>
                                    <p>Amount</p>
                                    <p>Status</p>
                                    <p>Withdrawal Date</p>
                                    </div>
                                  {walletInfo.map((d,index)=>(
                                    <div className={`flex justify-between items-center text-sm px-4 py-4
                                    ${index % 2 === 0 ? "bg-white" : "bg-gray-100"}
                                  `}>
                                      <div className=''>
                                      <p>{d.amount}</p>
                                      <p className='text-gray-400 text-xs'>{d.account}</p>
                                      </div>   
                    
                                      <div className='w-16 py-2'>
                                        <img src={d.status} alt="" />
                                      </div>
                    
                                      <div>
                                        <p>{d.date}</p>
                                        <p className='text-gray-400 text-xs'>{d.time}</p>
                                        <p></p>
                                      </div>
                                    </div>
                                    
                                  ))}
                                </div>
                    
                                
                              </div>

                </div>
            </div>

        </div>
      
    </div>
  )
}

export default WalletAll

export const walletInfo =[
  {
    amount: '₦100,200',
    account: '**** 46793',
    status: completed,
    date: "12-06-2023",
    time: "5:52 PM"
  },
  {
    amount: '₦100,200',
    account: '**** 46793',
    status: pending,
    date: "12-06-2023",
    time: "5:52 PM"
  },
  {
    amount: '₦100,200',
    account: '**** 46793',
    status: completed,
    date: "12-06-2023",
    time: "5:52 PM"
  },
  {
    amount: '₦100,200',
    account: '**** 46793',
    status: pending,
    date: "12-06-2023",
    time: "5:52 PM"
  },
  {
    amount: '₦100,200',
    account: '**** 46793',
    status: completed,
    date: "12-06-2023",
    time: "5:52 PM"
  },
  {
    amount: '₦100,200',
    account: '**** 46793',
    status: pending,
    date: "12-06-2023",
    time: "5:52 PM"
  },
  {
    amount: '₦100,200',
    account: '**** 46793',
    status: completed,
    date: "12-06-2023",
    time: "5:52 PM"
  },
  {
    amount: '₦100,200',
    account: '**** 46793',
    status: pending,
    date: "12-06-2023",
    time: "5:52 PM"
  },
  {
    amount: '₦100,200',
    account: '**** 46793',
    status: completed,
    date: "12-06-2023",
    time: "5:52 PM"
  },
  {
    amount: '₦100,200',
    account: '**** 46793',
    status: pending,
    date: "12-06-2023",
    time: "5:52 PM"
  },
  {
    amount: '₦100,200',
    account: '**** 46793',
    status: completed,
    date: "12-06-2023",
    time: "5:52 PM"
  },
  {
    amount: '₦100,200',
    account: '**** 46793',
    status: pending,
    date: "12-06-2023",
    time: "5:52 PM"
  },
  {
    amount: '₦100,200',
    account: '**** 46793',
    status: completed,
    date: "12-06-2023",
    time: "5:52 PM"
  },
  {
    amount: '₦100,200',
    account: '**** 46793',
    status: pending,
    date: "12-06-2023",
    time: "5:52 PM"
  },
  {
    amount: '₦100,200',
    account: '**** 46793',
    status: completed,
    date: "12-06-2023",
    time: "5:52 PM"
  },
]

