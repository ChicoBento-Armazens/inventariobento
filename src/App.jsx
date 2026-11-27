// OLHA AQUI: Troquei BrowserRouter por HashRouter na importação!
import { HashRouter, Routes, Route } from "react-router-dom"; 

import Home from "./pages/home/index.jsx";
import Products from "./pages/products/index.jsx";
import ProductPage from "./pages/product/index.jsx";
import Login from "./pages/login/index.jsx";
import Profile from "./pages/profile/index.jsx";
import Cadastro from "./pages/cadastro/index.jsx";
import ProductForm from "./pages/productForm/index.jsx";
import Tutorials from "./pages/tutoriais/index.jsx";

function App() {
  return (
    // O HashRouter é ótimo para o GitHub Pages mesmo!
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/products" element={<Products />} />

        {/* PRODUCT PAGE */}
        <Route path="/product/:id" element={<ProductPage />} />

        <Route path="/login" element={<Login />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/cadastro" element={<Cadastro />} />
        <Route path="/product/new" element={<ProductForm />} />
        <Route path="/product/edit/:id" element={<ProductForm />} />
        <Route path="/tutorials" element={<Tutorials />} />
      </Routes>
    </HashRouter>
  );
}

export default App;