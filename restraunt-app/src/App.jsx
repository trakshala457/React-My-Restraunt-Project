import { BrowserRouter, Route, Routes } from "react-router-dom"

import Navbar from "./Components/Navbar"
import Home from "./Components/Home"
import Menu from "./Components/Menu"
import Cart from "./Components/Cart"
import { CartProvider } from "./Components/CartProvider/CartProvider"

const App = () => {
  return (
    <BrowserRouter>
      <CartProvider>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </CartProvider>
    </BrowserRouter>
  )
}

export default App