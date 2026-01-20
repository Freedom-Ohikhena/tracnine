import React, { useState } from 'react'
import Nav from './Nav'
import Nav2 from './Nav2'
import pending from './pending.png'
import completed from './completed.png'
import arrow from './arrow-right.png'
import { useNavigate } from "react-router-dom";
import question from './question.png'
import close from './close.png'
import comp from './comp.png'

const Wallet = () => {
  const navigate = useNavigate();

  const [showWithdraw, setShowWithdraw] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [showLoadingPopup, setShowLoadingPopup] = useState(false);

  const [bank, setBank] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [amount, setAmount] = useState('');

  const isFormFilled = bank || accountNumber || amount;

  return (
    <div className="flex bg-gray-100 min-h-screen overflow-x-hidden">
      <Nav/>

      <div className="flex-1 ml-[20vw] flex flex-col">
        <Nav2/>

        <div className="px-8 py-24 max-w-full flex flex-col gap-8">

          {/* WALLET BALANCE */}
          <div className="flex justify-between items-center w-[75vw] px-4 py-6 bg-white rounded-lg">
            <div>
              <p className="text-xs text-gray-400">WALLET BALANCE 👇🏽</p>
              <p className="text-2xl font-medium pt-2">₦300,000.00</p>
            </div>

            <button
              onClick={() => setShowWithdraw(true)}
              className="px-8 py-4 rounded-xl bg-[rgba(23,99,112,1)] text-white"
            >
              Withdraw
            </button>
          </div>

          {/* WITHDRAWAL HISTORY */}
          <div className="bg-white w-[75vw] py-4 rounded-lg">
            <div className="flex justify-between w-[20vw] px-4 pb-4 text-sm text-gray-500">
              <p>Withdrawal history</p>

              <div
                className="flex items-center gap-1 cursor-pointer"
                onClick={() => navigate('/walletAll')}
              >
                <p className="text-[rgba(23,99,112,1)]">View all</p>
                <img src={arrow} alt="arrow" />
              </div>
            </div>

            {walletInfo.map((d, index) => (
              <div
                key={index}
                className={`flex justify-between items-center text-sm px-4 py-4
                ${index % 2 === 0 ? "bg-white" : "bg-gray-100"}`}
              >
                <div>
                  <p>{d.amount}</p>
                  <p className="text-gray-400 text-xs">{d.account}</p>
                </div>

                <div className="w-16">
                  <img src={d.status} alt="status" />
                </div>

                <div>
                  <p>{d.date}</p>
                  <p className="text-gray-400 text-xs">{d.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FIRST POPUP — WITHDRAW FORM */}
      {showWithdraw && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setShowWithdraw(false)}
          />

          <div className="relative bg-white w-[33vw] rounded-xl p-6 z-50">
            <div
              className='flex items-center justify-end gap-1 text-xs cursor-pointer'
              onClick={() => setShowWithdraw(false)}
            >
              <p>Close</p>
              <img src={close} alt="" className='h-4'/>
            </div>

            <p className="text-xl font-semibold mb-4">Withdrawal</p>
            <p className='text-sm text-gray-500'>
              Kindly fill out the details below to withdraw your funds.
            </p>

            <p className='py-4'>Bank name</p>
            <select
              value={bank}
              onChange={(e) => setBank(e.target.value)}
              className='h-12 bg-gray-100 w-[30vw] px-4 rounded-md text-gray-600'
            >
              <option value="">Select bank name</option>
              <option>Access Bank</option>
              <option>Eco Bank</option>
              <option>First Bank</option>
              <option>United Bank for Africa</option>
              <option>Parallex Bank</option>
              <option>Unity Bank</option>
            </select>

            <p className='py-4'>Account Number</p>
            <input
              value={accountNumber}
              onChange={(e) => setAccountNumber(e.target.value)}
              type="number"
              className='h-12 bg-gray-100 w-[30vw] px-4 rounded-md text-gray-600'
            />

            <div className='pt-6 text-sm'>
              <p className='text-gray-500'>
                Wallet Balance (NGN): <span className='font-medium'>₦300,000</span>
              </p>
              <div className='flex gap-2 items-center'>
                <img src={question} alt="" />
                <p className='text-gray-500'>
                  Wallet Balance (NGN): <span className='font-medium'>₦300,000</span>
                </p>
              </div>
            </div>

            <p className='py-4'>Amount</p>
            <input
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              type="number"
              className='h-12 bg-gray-100 w-[30vw] px-4 rounded-md text-gray-600'
            />

            <div
              onClick={() => {
                if (!isFormFilled) return;
                setShowWithdraw(false);
                setShowSummary(true);
              }}
              className={`flex w-[30vw] justify-center h-12 my-6 rounded-md cursor-pointer
              ${isFormFilled ? 'bg-[rgba(23,99,112,1)] text-white' : 'bg-[rgba(234,248,251,1)] text-gray-600'}`}
            >
              <button disabled={!isFormFilled} className='font-medium'>
                Withdraw
              </button>
            </div>

            <div>
              <p>NOTE:</p>
              <p className='text-sm text-gray-600'>
                <li>Minimum amount per transaction is ₦5,000.00</li>
              </p>
              <p className='text-sm text-gray-600'>
                <li>Maximum amount per transaction is ₦10,000,000.00</li>
              </p>
            </div>
          </div>
        </div>
      )}

      {/* SECOND POPUP — SUMMARY */}
      {showSummary && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setShowSummary(false)}
          />

          <div className="relative bg-white w-[33vw] rounded-xl p-6 z-50">
            <div
              className="flex justify-end text-xs cursor-pointer"
              onClick={() => setShowSummary(false)}
            >
              <div className='flex items-center'>
                <img src={close} alt="" />
                <p>Close</p>
              </div>
            </div>

            <p className="text-2xl text-[rgba(23,99,112,1)] font-semibold mb-6">
              Withdrawal Confirmation
            </p>

            <p className='text-sm text-gray-600 mb-4'>
              Kindly confirm the following information below to process your withdrawal.
            </p>

            <div className="flex justify-between text-sm">
              <div className='flex flex-col gap-4 text-gray-400'>
                <p>Withdrawal Balance (NGN):</p>
                <p>Withdrawal Additional Fee:</p>
                <p>Bank Name:</p>
                <p>Bank Account Number:</p>
                <p>Bank Account Name:</p>
              </div>

              <div className='flex flex-col gap-4 font-medium'>
                <p>₦300,000.00</p>
                <p>₦0.00</p>
                <p>{bank}</p>
                <p>{accountNumber}</p>
                <p>Olajide Taiwo</p>
              </div>
            </div>

            <div className="flex justify-between mt-6">
              <button className="px-6 py-3 rounded-md font-medium bg-[rgba(234,248,251,1)] text-[rgba(23,99,112,1)]">
                No, Cancel
              </button>

              <button
                onClick={() => {
                  setShowSummary(false);
                  setShowLoadingPopup(true);
                }}
                className="px-24 py-3 font-medium rounded-md bg-[rgba(23,99,112,1)] text-white"
              >
                Yes, Confirm
              </button>
            </div>
          </div>
        </div>
      )}

      {/* THIRD POPUP — LOADING POPUP (EMPTY FOR DESIGN) */}
      {showLoadingPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setShowLoadingPopup(false)}
          />
          

          <div className="relative bg-white w-[35vw] h-[50vh] rounded-xl z-50 flex flex-col items-center justify-center">
            <p className='text-2xl font-medium pt-8'>Processing...</p>
            <p className='pt-4 pb-10 text-gray-600'>Your withdrawal request is under processing, please 
              <span className='flex justify-center items-center'>kindly be patient.</span></p>
            <img src={comp} alt="comp" className='pb-10'/>
          </div>
        </div>
      )}
    </div>
  )
}

export default Wallet;

export const walletInfo = [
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
  }
];
