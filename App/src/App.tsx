import { Routes, Route } from "react-router-dom";
import Cart from "./components/Cart";
import ProductList from "./components/ProductList";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<ProductList />}/>
      <Route path="/products" element={<ProductList />}/>
      <Route path="/products/cart" element={<Cart />}/>
    </Routes>
  )
}