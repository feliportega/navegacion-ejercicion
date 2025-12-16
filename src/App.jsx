
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import './App.css'
import Products from './Products'
import Register from './Register'
import Home from './Home'
import Login from './Login'

function App() {
  

  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home></Home>}></Route>
        <Route path='/products/:id' element={<Products></Products>}></Route>
        <Route path='/login' element={<Login></Login>}></Route>
        <Route path='/register' element={<Register></Register>}></Route>
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
