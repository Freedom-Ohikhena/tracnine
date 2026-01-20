import './App.css'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
// import Registration from './Components/registration'
import Nav from './Components/Nav'
import Login from './Components/Login'
import Registration from './Components/Registration'
import Gadgets from './Components/Gadgets'
import Orders from './Components/Orders'
import Wallet from './Components/Wallet'
import Account from './Components/Account'
import Dashboard from './Components/Dashboard'
import Nav2 from './Components/Nav2'
import Gadgetmain from './Components/Gadgetmain'
import Orderinfopp from './Components/Orderinfopp'
import WalletAll from './Components/WalletAll'
import Help from './Components/Help'
import Faq from './Components/Faq'
import Forgotpassword from './Components/Forgotpassword'
import Resetpassword from './Components/Resetpassword'


function App() {

  return (
    <>
      <div>
        <BrowserRouter>
        <Routes>
          <Route path='/' element={<Login/>}/>
          <Route path='Login' element={<Login/>}/>
          <Route path='Gadgets' element={<Gadgets/>}/>
          <Route path='Orders' element={<Orders/>}/>
          <Route path="/orders/:gadgetName" element={<Orderinfopp />} />
          <Route path='Wallet' element={<Wallet/>}/>
          <Route path='Account' element={<Account/>}/>
          <Route path='Dashboard' element={<Dashboard/>}/>
          <Route path='Gadgetmain' element={<Gadgetmain/>}/>
          <Route path='WalletAll' element={<WalletAll/>}/>
          <Route path='Help' element={<Help/>}/>
          <Route path='Faq' element={<Faq/>}/>
          <Route path='Registration' element={<Registration/>}/>
          <Route path='Forgotpassword' element={<Forgotpassword/>}/>
          <Route path='Resetpassword' element={<Resetpassword/>}/>



        </Routes>
        </BrowserRouter>
      </div>
    </>
  )
}

export default App
