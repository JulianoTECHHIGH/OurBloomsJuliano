import {Routes, Route} from 'react-router'
import Navbar from './components/Navbar.jsx'
import './App.css';
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Gallery from './pages/Gallery.jsx'
import Signup from './pages/Signup.jsx'
import Login from './pages/Login.jsx'

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element ={<Home />}/>
        <Route path="/about" element ={<About />}/>
        <Route path="/gallery" element ={<Gallery />}/>
        <Route path="/signup" element = {<Signup />}/>
        <Route path="/login" element = {<Login />}/>
      </Routes>
    </>
  )
}

export default App;