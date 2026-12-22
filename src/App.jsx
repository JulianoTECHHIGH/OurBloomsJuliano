import {Navigate, Routes, Route} from 'react-router'
import Navbar from './components/Navbar.jsx'
import './App.css';
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Gallery from './pages/Gallery.jsx'
import Signup from './pages/Signup.jsx'
import Login from './pages/Login.jsx'
import ForgotPass from './pages/ForgotPass.jsx'
import Confirmation from './pages/Confirmation.jsx'
import NewPassword from './pages/NewPassword.jsx'
import Account from './pages/Account.jsx'
import Cart from './pages/Cart.jsx'
import Checkout from './pages/Checkout.jsx'
import OrderConfirmation from './pages/OrderConfirmation.jsx'
import Orders from './pages/Orders.jsx'

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element ={<Home />}/>
        <Route path="/about" element ={<About />}/>
        <Route path="/shop" element={<Navigate to="/gallery" replace />}/>
        <Route path="/gallery" element ={<Gallery />}/>
        <Route path="/cart" element={<Cart />}/>
        <Route path="/checkout" element={<Checkout />}/>
        <Route path="/orders" element={<Orders />}/>
        <Route path="/order-confirmation/:id" element={<OrderConfirmation />}/>
        <Route path="/signup" element = {<Signup />}/>
        <Route path="/login" element = {<Login />}/>
        <Route path="/forgot-password" element = {<ForgotPass />}/>
        <Route path="/new-password" element={<NewPassword />}/>
        <Route path="/email-confirmed" element={<Confirmation />}/>
        <Route path="/account" element={<Account />}/>
      </Routes>
    </>
  )
}

export default App;