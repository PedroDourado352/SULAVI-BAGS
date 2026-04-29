import './styles/App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { Footer } from './Components/layout/Footer';
import { Navbar } from './Components/layout/Navbar';
import CartDrawer from './Components/ui/CartDrawer';
import Acessorios from './pages/Acessorios';
import Bags from './pages/Bags';
import Cadastro from './pages/Cadastro';
import Carteiras from './pages/Carteiras';
import Colecoes from './pages/Colecoes';
import Home from './pages/Home';
import Login from './pages/Login';
import MaisVendidos from './pages/MaisVendidos';
import NotFound from './pages/NotFound';
import Outlet from './pages/Outlet';
import Produtos from './pages/Produtos';
import QuemSomos from './pages/QuemSomos';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <Navbar />
          <CartDrawer />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/home" element={<Home />} />
              <Route path="/colecoes" element={<Colecoes />} />
              <Route path="/bags" element={<Bags />} />
              <Route path="/carteiras" element={<Carteiras />} />
              <Route path="/acessorios" element={<Acessorios />} />
              <Route path="/produtos" element={<Produtos />} />
              <Route path="/mais-vendidos" element={<MaisVendidos />} />
              <Route path="/outlet" element={<Outlet />} />
              <Route path="/login" element={<Login />} />
              <Route path="/cadastro" element={<Cadastro />} />
              <Route path="/quem-somos" element={<QuemSomos />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
