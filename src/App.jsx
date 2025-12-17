
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import './App.css'
import Products from './Products'
import Register from './Register'
import Home from './Home'
import Login from './Login'
import Cart from './Cart'
import ProductDetail from './ProductDetail'

function App() {
  

  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home></Home>}></Route>
        <Route path='/products' element={<Products></Products>}></Route>
        <Route path='/products/:id' element={<ProductDetail></ProductDetail>}></Route>
        <Route path='/login' element={<Login></Login>}></Route>
        <Route path='/register' element={<Register></Register>}></Route>
        <Route path='/cart' element={<Cart></Cart>}></Route>
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
