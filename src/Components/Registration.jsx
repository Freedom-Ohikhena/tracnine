// import React, { useState } from "react";
// import logo from "./kangaroono_icon 1.png";
// import { FaRegEye, FaRegEyeSlash } from "react-icons/fa6";
// import { useNavigate } from "react-router-dom";
// import placeholder from './placeholder.png'

// const Registration = () => {
//   const [showPassword, setShowPassword] = useState(false);
//   const [password, setPassword] = useState("");
//   const [firstName, setFirstName] = useState("");
//   const [lastName, setLastName] = useState("");
//   const [acceptTerms, setAcceptTerms] = useState(false);
  

//   const [showModal, setShowModal] = useState(false); // modal state
//   const [accounts, setAccounts] = useState([]); // store all accounts

//   const navigate = useNavigate();

//   // Password strength validation
//   const hasMinLength = password.length >= 8;
//   const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
//   const isStrongPassword = hasMinLength && hasSpecialChar;

//   // ========== Modal form data ==========
//   const [modalStep, setModalStep] = useState(1);
//   const [modalData, setModalData] = useState({
//     profileImage: null,
//     file: null,
//     phone: "",
//     address: "",
//   });

//   const handleModalChange = (e) => {
//     const { name, value, files } = e.target;
//     if (files) {
//       setModalData({ ...modalData, [name]: files[0] });
//     } else {
//       setModalData({ ...modalData, [name]: value });
//     }
//   };

//   const handleModalNext = () => setModalStep(modalStep + 1);
//   const handleModalBack = () => setModalStep(modalStep - 1);

//   const handleModalSubmit = () => {
//     const account = {
//       firstName,
//       lastName,
//       password,
//       ...modalData,
//     };
//     setAccounts([...accounts, account]);
//     console.log("Saved account:", account);
//     setShowModal(false);
//     alert("Account created successfully!");
//   };

//   return (
//     <div>
//       <div className="mx-28 my-12">
//         <img src={logo} alt="logo" className="h-18" />
//       </div>

//       <div className="flex justify-center flex-col w-3xl mx-auto items-center p-8 rounded-md">
//         <p className="pb-12 font-medium text-gray-500 text-4xl">
//           Merchant Registration
//         </p>

//         <div className="flex flex-col items-start mx-auto gap-6">

//           {/* First & Last Name */}
//           <div className="flex gap-6 my-6">
//             <div className="flex flex-col gap-4">
//               <p>First Name</p>
//               <input
//                 value={firstName}
//                 onChange={(e) => setFirstName(e.target.value)}
//                 className="h-12 bg-gray-100 w-[15vw] px-4 rounded-md"
//               />
//             </div>

//             <div className="flex flex-col gap-4">
//               <p>Last Name</p>
//               <input
//                 value={lastName}
//                 onChange={(e) => setLastName(e.target.value)}
//                 className="h-12 bg-gray-100 w-[15vw] px-4 rounded-md"
//               />
//             </div>
//           </div>

//           {/* Password */}
//           <div className="flex flex-col gap-2 w-full">
//             <p>Password</p>

//             <div className="relative w-[32vw]">
//               <input
//                 type={showPassword ? "text" : "password"}
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 className="h-12 bg-gray-100 w-full px-4 pr-12 rounded-md"
//               />
//               <span
//                 onClick={() => setShowPassword(!showPassword)}
//                 className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-gray-600 hover:text-[rgba(23,99,112,1)]"
//               >
//                 {showPassword ? <FaRegEyeSlash size={18} /> : <FaRegEye size={18} />}
//               </span>
//             </div>

//             {/* Strength Bar */}
//             <div className="w-[32vw] h-2 bg-gray-200 rounded-full mt-2 overflow-hidden my-2">
//               <div
//                 className={`h-full transition-all duration-500 ${
//                   isStrongPassword ? "w-full bg-[rgba(23,99,112,1)]" : "w-1/3 bg-[rgba(23,99,112,1)]"
//                 }`}
//               />
//             </div>

//             <p className="font-thin text-sm">
//               Password should have at least <span className="font-medium">8 letters and 1 special character</span>
//             </p>

//             {/* Terms */}
//             <div className="flex items-center gap-2 mt-4">
//               <input
//                 type="checkbox"
//                 checked={acceptTerms}
//                 onChange={() => setAcceptTerms(!acceptTerms)}
//                 className="accent-[rgba(23,99,112,1)]"
//               />
//               <p className="text-gray-500">
//                 Accept <span className="text-[rgba(23,99,112,1)]">Terms</span> and{" "}
//                 <span className="text-[rgba(23,99,112,1)]">Conditions</span> and{" "}
//                 <span className="text-[rgba(23,99,112,1)]">Privacy Policy</span>
//               </p>
//             </div>

//             {/* Create Account */}
//             <div className="flex justify-center mt-4">
//               <button
//                 className="border border-[rgba(23,99,112,1)] px-8 py-4 w-[32vw] rounded-xl text-white bg-[rgba(23,99,112,1)]"
//                 onClick={() => setShowModal(true)}
//                 disabled={!acceptTerms || !isStrongPassword || !firstName || !lastName}
//               >
//                 Create Account
//               </button>
//             </div>

//             {/* Already have account */}
//             <div className="flex justify-center gap-2 py-6">
//               <p>Already have an account?</p>
//               <p
//                 className="text-[rgba(23,99,112,1)] cursor-pointer"
//                 onClick={() => navigate("/Login")}
//               >
//                 Log In
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* ======= MODAL POPUP ======= */}
//       {showModal && (
//   <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
//     <div className="bg-white w-[40vw] rounded-xl p-6 relative px-12 flex flex-col gap-6">
//       {/* Step indicator */}
//       <div className="flex justify-end gap-2 mb-4">
//         <div className={`w-12 h-2 rounded-full ${modalStep === 1 ? "bg-teal-700" : "bg-teal-200"}`} />
//         <div className={`w-12 h-2 rounded-full ${modalStep === 2 ? "bg-teal-700" : "bg-teal-200"}`} />
//       </div>

//       <button
//         className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
//         onClick={() => setShowModal(false)}
//       >
//         ✕
//       </button>

      // {modalStep === 1 && (
      //   <div className="flex flex-col gap-4 items-cente">
      //     <p className="text-xl font-semibold">Set up your profile</p>

      //     {/* Profile image */}
      //     <div className="flex justify-center w-full">
      //       <div className="relative group w-[10vw] max-w-[120px] min-w-[80px] aspect-square">
              
      //         {/* Profile Image */}
      //         <img
      //           src={
      //             modalData.profileImage
      //               ? URL.createObjectURL(modalData.profileImage)
      //               : placeholder
      //           }
      //           alt="profile"
      //           className="w-full h-full rounded-full object-cover border-2 border-gray-200 shadow-sm group-hover:opacity-80 transition"
      //         />

      //         {/* Upload button */}
      //         <label className="absolute bottom-1 right-1 bg-white p-1.5 rounded-full shadow cursor-pointer border hover:scale-105 transition">
      //           <input
      //             type="file"
      //             name="profileImage"
      //             accept="image/*"
      //             onChange={handleModalChange}
      //             className="hidden"
      //           />
      //           <svg
      //             xmlns="http://www.w3.org/2000/svg"
      //             className="h-4 w-4 text-gray-600"
      //             fill="none"
      //             viewBox="0 0 24 24"
      //             stroke="currentColor"
      //           >
      //             <path
      //               strokeLinecap="round"
      //               strokeLinejoin="round"
      //               strokeWidth={2}
      //               d="M3 7h2l2-3h10l2 3h2v13H3V7z"
      //             />
      //             <circle cx="12" cy="13" r="3" />
      //           </svg>
      //         </label>

      //       </div>
      //     </div>


      //     {/* Description */}
      //     <div className="w-full">
      //       <label className="text-sm">Description</label>
      //       <textarea
      //         name="phone"
      //         value={modalData.phone}
      //         onChange={handleModalChange}
      //         className="w-full border bg-gray-100 rounded-md p-2 mt-1 h-36"
      //         placeholder="Email or description"
      //       />
      //     </div>

      //     {/* Valid ID */}
      //     <div className="w-full">
      //       <label className="text-sm">Valid ID card</label>
      //       <label className="flex items-center justify-center h-20 border border-dashed bg-gray-100 rounded-md h-16 cursor-pointer mt-1">
      //         <input
      //           type="file"
      //           name="file"
      //           onChange={handleModalChange}
      //           className="hidden"
      //         />
      //         {modalData.file ? modalData.file.name : "Upload your Valid ID card"}
      //       </label>
      //     </div>

      //     <div className="flex justify-between w-full mt-4">
      //       <button
      //         className="border border-[rgba(23,99,112,1)] w-60 text-[rgba(23,99,112,1)] py-2 px-4 rounded-md"
      //         onClick={handleModalBack}
      //       >
      //         Skip &gt;&gt;
      //       </button>
      //       <button
      //         className="bg-[rgba(23,99,112,1)] w-60 text-white py-2 px-4 rounded-md"
      //         onClick={handleModalNext}
      //       >
      //         Continue
      //       </button>
      //     </div>
      //   </div>
      // )}

      // {modalStep === 2 && (
      //   <div className="flex flex-col gap-4 items-cente">
      //     {/* <p className="text-xl font-semibold">Additional Information</p> */}
      //     <p className="text-xl font-semibold">Set up your profile</p>

      //     <p>Fill your bank details</p>


      //     <div>
      //       <p>Bank name</p>
      //       <select name="" id="" className="w-full border rounded-md p-2"
      //       >
      //         <option value="">Access Bank</option>
      //         <option value="">Parallex Bank</option>
      //         <option value="">United Bank for Africa</option>
      //         <option value="">Union Bank</option>
      //       </select>
      //     </div>

      //     <div className="py-4">
      //       <p>Account number</p>
      //       <input type="number" className="w-full border rounded-md p-2"/>
      //     </div>

      //     <div>
      //       <p>Bank type</p>
      //       <select name="" id="" className="w-full border rounded-md p-2">
      //         <option value="">Savings</option>
      //         <option value="">Current</option>
      //       </select>
      //     </div>

      //     <div className="flex justify-between w-full mt-4">
      //       <button
      //         className="border border-[rgba(23,99,112,1)] w-60 text-[rgba(23,99,112,1)] py-2 px-4 rounded-md"
      //         onClick={handleModalBack}
      //       >
      //         Back
      //       </button>
      //       <button
      //         className="bg-[rgba(23,99,112,1)] text-white w-60 py-2 px-4 rounded-md"
      //         onClick={() => {
      //           handleModalSubmit()
      //           navigate('/Dashboard')
      //         }}>
      //         Submit
      //       </button>

      //     </div>
      //   </div>
      // )}
//     </div>
//   </div>
// )}

//     </div>
//   );
// };

// export default Registration;



import React, { useState } from "react";
import logo from "./kangaroono_icon 1.png";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import placeholder from "./placeholder.png";
import success from './success.png'

const Registration = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [acceptTerms, setAcceptTerms] = useState(false);

  const [showModal, setShowModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const [accounts, setAccounts] = useState([]);

  const navigate = useNavigate();

  const hasMinLength = password.length >= 8;
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
  const isStrongPassword = hasMinLength && hasSpecialChar;

  const [modalStep, setModalStep] = useState(1);
  const [modalData, setModalData] = useState({
    profileImage: null,
    file: null,
    phone: "",
    address: "",
  });

  const handleModalChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setModalData({ ...modalData, [name]: files[0] });
    } else {
      setModalData({ ...modalData, [name]: value });
    }
  };

  const handleModalNext = () => setModalStep(2);
  const handleModalBack = () => setModalStep(1);

  // const handleModalSubmit = () => {
  //   const account = {
  //     firstName,
  //     lastName,
  //     password,
  //     ...modalData,
  //   };

  //   setAccounts([...accounts, account]);
  //   setShowModal(false);
  //   setShowSuccessModal(true);
  // };

  const handleModalSubmit = () => {
  const account = {
    firstName,
    lastName,
    password,
    ...modalData,
  };

  setAccounts([...accounts, account]);

  setShowModal(false);
  setShowSuccessModal(true); // ✅ ONLY show success modal
};


  return (
    <div>
      <div className="mx-28 mb-4 mt-12">
        <img src={logo} alt="logo" className="h-18" />
      </div>

      <div className="flex justify-center flex-col w-3xl mx-auto items-center rounded-md">
        <p className="pb-12 font-medium text-gray-500 text-4xl">
          Merchant Registration
        </p>

        <div className="flex flex-col items-start mx-auto gap-6">
          <div className="flex gap-6 my-6">
            <div className="flex flex-col gap-4">
              <p>First Name</p>
              <input
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="h-12 bg-gray-100 w-[15vw] px-4 rounded-md"
              />
            </div>

            <div className="flex flex-col gap-4">
              <p>Last Name</p>
              <input
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="h-12 bg-gray-100 w-[15vw] px-4 rounded-md"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 w-full">
            <p>Password</p>

            <div className="relative w-[32vw]">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-12 bg-gray-100 w-full px-4 pr-12 rounded-md"
              />
              <span
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-gray-600"
              >
                {showPassword ? <FaRegEyeSlash /> : <FaRegEye />}
              </span>
            </div>

            <div className="w-[32vw] h-2 bg-gray-200 rounded-full my-2">
              <div
                className={`h-full transition-all duration-500 ${
                  isStrongPassword
                    ? "w-full bg-[rgba(23,99,112,1)]"
                    : "w-1/3 bg-[rgba(23,99,112,1)]"
                }`}
              />
            </div>

            <p className="text-sm">
              Password should have at least{" "}
              <span className="font-medium">
                8 letters and 1 special character
              </span>
            </p>

            <div className="flex items-center gap-2 mt-4">
              <input
                type="checkbox"
                checked={acceptTerms}
                onChange={() => setAcceptTerms(!acceptTerms)}
                className="accent-[rgba(23,99,112,1)]"
              />
              <p className="text-gray-500">
                Accept <span className="text-[rgba(23,99,112,1)]">Terms</span>{" "}
                and <span className="text-[rgba(23,99,112,1)]">Conditions</span>{" "}
                and{" "}
                <span className="text-[rgba(23,99,112,1)]">Privacy Policy</span>
              </p>
            </div>

            <div className="flex justify-center mt-4">
              <button
                className="bg-[rgba(23,99,112,1)] text-white px-8 py-4 w-[32vw] rounded-xl"
                onClick={() => setShowModal(true)}
                disabled={!acceptTerms || !isStrongPassword}
              >
                Create Account
              </button>
            </div>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white w-[40vw] rounded-xl p-8 px-12">
            <div className="flex justify-end gap-2 mb-6">
              <div
                className={`w-12 h-2 rounded-full ${
                  modalStep === 1 ? "bg-teal-700" : "bg-teal-200"
                }`}
              />
              <div
                className={`w-12 h-2 rounded-full ${
                  modalStep === 2 ? "bg-teal-700" : "bg-teal-200"
                }`}
              />
            </div>

                  {modalStep === 1 && (
        <div className="flex flex-col gap-4 items-cente">
          <p className="text-xl font-semibold">Set up your profile</p>

          {/* Profile image */}
          <div className="flex justify-center w-full">
            <div className="relative group w-[10vw] max-w-[120px] min-w-[80px] aspect-square">
              
              {/* Profile Image */}
              <img
                src={
                  modalData.profileImage
                    ? URL.createObjectURL(modalData.profileImage)
                    : placeholder
                }
                alt="profile"
                className="w-full h-full rounded-full object-cover border-2 border-gray-200 shadow-sm group-hover:opacity-80 transition"
              />

              {/* Upload button */}
              <label className="absolute bottom-1 right-1 bg-white p-1.5 rounded-full shadow cursor-pointer border hover:scale-105 transition">
                <input
                  type="file"
                  name="profileImage"
                  accept="image/*"
                  onChange={handleModalChange}
                  className="hidden"
                />
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-gray-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 7h2l2-3h10l2 3h2v13H3V7z"
                  />
                  <circle cx="12" cy="13" r="3" />
                </svg>
              </label>

            </div>
          </div>


          {/* Description */}
          <div className="w-full">
            <label className="text-sm">Description</label>
            <textarea
              name="phone"
              value={modalData.phone}
              onChange={handleModalChange}
              className="w-full border bg-gray-100 rounded-md p-2 mt-1 h-36"
              placeholder="Email or description"
            />
          </div>

          {/* Valid ID */}
          <div className="w-full">
            <label className="text-sm">Valid ID card</label>
            <label className="flex items-center justify-center h-20 border border-dashed bg-gray-100 rounded-md h-16 cursor-pointer mt-1">
              <input
                type="file"
                name="file"
                onChange={handleModalChange}
                className="hidden"
              />
              {modalData.file ? modalData.file.name : "Upload your Valid ID card"}
            </label>
          </div>

          <div className="flex justify-between w-full mt-4">
            <button
              className="border border-[rgba(23,99,112,1)] w-60 text-[rgba(23,99,112,1)] py-2 px-4 rounded-md"
              onClick={handleModalBack}
            >
              Skip &gt;&gt;
            </button>
            <button
              className="bg-[rgba(23,99,112,1)] w-60 text-white py-2 px-4 rounded-md"
              onClick={handleModalNext}
            >
              Continue
            </button>
          </div>
        </div>
      )}

            {modalStep === 2 && (
        <div className="flex flex-col gap-4 items-cente">
          {/* <p className="text-xl font-semibold">Additional Information</p> */}
          <p className="text-xl font-semibold">Set up your profile</p>

          <p>Fill your bank details</p>


          <div>
            <p>Bank name</p>
            <select name="" id="" className="w-full border rounded-md p-2"
            >
              <option value="">Access Bank</option>
              <option value="">Parallex Bank</option>
              <option value="">United Bank for Africa</option>
              <option value="">Union Bank</option>
            </select>
          </div>

          <div className="py-4">
            <p>Account number</p>
            <input type="number" className="w-full border rounded-md p-2"/>
          </div>

          <div>
            <p>Bank type</p>
            <select name="" id="" className="w-full border rounded-md p-2">
              <option value="">Savings</option>
              <option value="">Current</option>
            </select>
          </div>

          <div className="flex justify-between w-full mt-4">
            <button
              className="border border-[rgba(23,99,112,1)] w-60 text-[rgba(23,99,112,1)] py-2 px-4 rounded-md"
              onClick={handleModalBack}
            >
              Back
            </button>
            <button
              className="bg-[rgba(23,99,112,1)] text-white w-60 py-2 px-4 rounded-md"
              onClick={() => {
                handleModalSubmit()
                // navigate('/Dashboard')
              }}>
              Submit
            </button>

          </div>
        </div>
      )}
          </div>
        </div>
      )}

      {showSuccessModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-8 w-[39vw] text-center">
            <div className="text-green-600 text-4xl mb-4 flex justify-center">
              <img src={success} alt="success" />
            </div>
            <div className="flex justify-center">
              <p className="text-xl font-semibold mb-2 text-green-400">
             Successful
            </p>
            </div>
            
            <p className="text-sm my-6">
              Your account is ready and empty.
              <br />
              <span>Upload your gadget to make it lively.</span>
            </p>

            <div className="flex justify-between py-8 mx-4">

              <button
              className="text-[rgba(23,99,112,1)] border border-[rgba(23,99,112,1)] bg-white w-54 py-3 rounded-md"
              onClick={() => navigate("/Dashboard")}
            >
              I'll do It later
            </button>

              <button
              className="bg-[rgba(23,99,112,1)] text-white w-54 py-3 rounded-md"
              onClick={() => navigate("/Gadgets")}
            >
              Upload Gadget
            </button>

            </div>
            
          </div>
        </div>
      )}
    </div>
  );
};

export default Registration;
