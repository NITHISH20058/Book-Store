import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Navbar from './Component/Navbar'
import Home from './Home'
import Products from './Products'
import NewArrivals from "./Component/NewArrivals"
import Contact from './Contact'
import Reviews from './Reviews'

function App() {


  return (
    <BrowserRouter>
      <Navbar/>
  <Routes>
        <Route path="/" element={<Home />} />
        <Route path='/products' element={<Products />} />
        <Route path='/newArrival' element={<NewArrivals/>}/>
        <Route path='/reviews' element={<Reviews/>}/>
        <Route path='/contact' element={<Contact/>}/>
  </Routes>
    </BrowserRouter>
  )
}

export default App
