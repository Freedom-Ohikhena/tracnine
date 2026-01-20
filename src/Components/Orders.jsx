import { useState } from 'react'
import Nav from './Nav'
import Nav2 from './Nav2'
import glass from './magnifyingglass.png'
import pending from './pending.png'
import completed from './completed.png'
import used from './used.png'
import dot from './dot.png'
import newq from './new.png'
import { useNavigate } from "react-router-dom";
// import { useEffect } from "react";

const STATUS_MAP = {
  pending: pending,
  completed: completed,
};
const Orders = () => {

  const navigate = useNavigate();
  const [openMenu, setOpenMenu] = useState(null);
  const [openStatusPopup, setOpenStatusPopup] = useState(null);
  const [orders, setOrders] = useState(OrdersInfo);
  
  // const STATUS_MAP = {
  //   pending: pending,
  //   completed: completed,
  // };

  return (
    
    <div className="flex bg-gray-100 min-h-screen overflow-x-hidden">
      {/* Sidebar */}
      <Nav />

      {/* Main Content */}
      <div className="flex-1 ml-[20vw] flex flex-col">
        <Nav2 />

        <div className="px-8 pt-24 max-w-full">
          {/* Filters */}
          <div className="mt-8 flex gap-6 flex-wrap">

            {/* Search */}
            <div className="relative w-[320px]">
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

            {/* Sort */}
            <div className="flex items-center gap-2 border border-gray-400 px-4 h-12 rounded-md">
              <p className="text-gray-400 whitespace-nowrap">Sort by:</p>
              <select className="outline-none bg-transparent">
                <option>None</option>
                <option>Name</option>
                <option>Price</option>
                <option>Storage space</option>
                <option>Quality</option>
              </select>
            </div>

            {/* Filter */}
            <div className="flex items-center gap-2 border border-gray-400 px-4 h-12 rounded-md">
              <p className="text-gray-400 whitespace-nowrap">Filter by:</p>
              <select className="outline-none bg-transparent">
                <option>None</option>
                <option>Name</option>
                <option>Price</option>
                <option>Storage space</option>
                <option>Quality</option>
              </select>
            </div>
          </div>


          <div className="w-full max-w-[80vw] mx-auto mt-8 overflow-x-hidden">

            {/* ===== TABLE HEADER ===== */}
            <div className="grid grid-cols-7 bg-[rgba(23,99,112,1)] text-white text-xs font-semibold">
              {[
                "Customer Name",
                "Contact",
                "Gadget",
                "Price (₦)",
                "Tag",
                "Order Date",
                "Status",
              ].map((title, index) => (
                <div
                  key={index}
                  className="px-4 py-4 text-center border-r border-white last:border-r-0"
                >
                  {title}
                </div>
              ))}
            </div>

            {/* ===== TABLE ROWS ===== */}
            {OrdersInfo.map((d, index) => (
              <div
                key={index}
                className={`grid grid-cols-7 items-center text-sm
                  ${index % 2 === 0 ? "bg-blue-50" : "bg-white"}
                `}
              >
                <div className="px-4 py-4 text-center border-r border-white">
                  {d.name}
                </div>

                <div className="px-4 py-4 text-center border-r border-white">
                  {d.contact}
                </div>

                <div className="px-4 py-4 text-center border-r border-white">
                  {d.gadget}
                </div>

                <div className="px-4 py-4 text-center border-r border-white">
                  ₦{d.price}
                </div>

                <div className="px-4 py-4 flex justify-center border-r border-white">
                  <img src={d.tag} alt="tag" className="h-5" />
                </div>

                <div className="px-4 py-4 text-center border-r border-white">
                  {d.date}
                </div>

                
                <div className="relative px-4 py-4 flex justify-center gap-3">

                    {/* Status icon */}
                    <img src={d.status} alt="status" className="h-5" />

                    {/* Dot menu */}
                    <img
                      src={dot}
                      alt="dot"
                      className="cursor-pointer"
                      onClick={() =>
                        setOpenMenu(openMenu === index ? null : index)
                      }
                    />

                    {/* Popup menu */}
                      {openMenu === index && (
                      <div className="absolute top-8 right-0 w-44 bg-white border rounded-md shadow-lg z-50">
                        <button
                          className="block w-full px-4 py-2 text-left hover:bg-gray-100"
                          onClick={() =>
                            navigate(`/orders/${d.gadget}`)
                          }
                        >
                          View details
                        </button>

                        <button
                          className="w-full text-left px-4 py-2 hover:bg-gray-100"
                          onClick={() => {
                            setOpenMenu(null);
                            console.log("Update status", d);
                          }}
                        >
                          Update status
                        </button>
                  </div>
                
                
            )}
            </div>
     
              </div>
            ))}

          </div>



        </div>
      </div>
    </div>
  )
}

export default Orders

export const OrdersInfo = [
  {
    header: "Name of Customer",
    name: "Bayo Oyakunle",
    contact: "09189358233",
    price: "250,000",
    gadget: "iPhone 13",
    tag: used,
    status: completed,
    date: "10-13-04",
  },
  {
    header: "Contact no.",
    name: "Bayo Oyakunle",
    contact: "09189358233",
    price: "250,000",
    gadget: "iPhone 13",
    tag: newq,
    status: pending,
    date: "10-13-04",
  },
  {
    header: "Gadget name",
    name: "Bayo Oyakunle",
    contact: "09189358233",
    price: "250,000",
    gadget: "iPhone 13",
    tag: used,
    status: completed,
    date: "10-13-04",
  },
  {
    header: "Price(N)",
    name: "Bayo Oyakunle",
    contact: "09189358233",
    price: "250,000",
    gadget: "iPhone 13",
    tag: newq,
    status: pending,
    date: "10-13-04",
  },
  {
    header: "Tag",
    name: "Bayo Oyakunle",
    contact: "09189358233",
    price: "250,000",
    gadget: "iPhone 13",
    tag: used,
    status: pending,
    date: "10-13-04",
  },
  {
    header: "Order date",
    name: "Bayo Oyakunle",
    contact: "09189358233",
    price: "250,000",
    gadget: "iPhone 13",
    tag: newq,
    status: completed,
    date: "10-13-04",
  },
   {
    header: "Status",
    name: "Bayo Oyakunle",
    contact: "09189358233",
    price: "250,000",
    gadget: "iPhone 13",
    tag: used,
    status: pending,
    date: "10-13-04",
  }
]
