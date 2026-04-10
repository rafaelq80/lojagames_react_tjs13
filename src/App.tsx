import { BrowserRouter, Route, Routes } from "react-router-dom"
import Footer from "./footer/Footer"
import Navbar from "./navbar/Navbar"
import Home from "./pages/home/Home"
import DeletarCategoria from "./components/categorias/deletarcategorias/DeletarCategoria"
import FormCategoria from "./components/categorias/formcategoria/FormCategoria"
import ListarCategorias from "./components/categorias/listarcategorias/ListarCategorias"
import DeletarProduto from "./components/produtos/deletarproduto/DeletarProduto"
import FormProduto from "./components/produtos/formproduto/FormProduto"
import ListarProdutos from "./components/produtos/listaprodutos/ListaProdutos"


function App() {

  /**
   * Ajustes na div container
   */

  return (
    <>
    <BrowserRouter>
      <Navbar />
        <div className="flex-1 w-full min-h-[81vh] pt-20 md:pt-16 bg-slate-200">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Home />} />
            <Route path="/categorias" element={<ListarCategorias />} />
            <Route path="/cadcategoria" element={<FormCategoria />} />
            <Route path="/editarcategoria/:id" element={<FormCategoria />} />
            <Route path="/deletarcategoria/:id" element={<DeletarCategoria />} />
            <Route path="/produtos" element={<ListarProdutos />} />
            <Route path="/cadproduto" element={<FormProduto />} />
            <Route path="/editarproduto/:id" element={<FormProduto />} />
            <Route path="/deletarproduto/:id" element={<DeletarProduto />} />
          </Routes>
        </div>
      <Footer />
    </BrowserRouter>
    </>
  )
}

export default App
