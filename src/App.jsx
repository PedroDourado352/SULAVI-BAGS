import './styles/App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import Bags from './pages/Bags';
import Cadastro from './pages/Cadastro';
import Colecoes from './pages/Colecoes';
import Home from './pages/Home';
import Login from './pages/Login';
import MaisVendidos from './pages/MaisVendidos';
import Outlet from './pages/Outlet';
import Produtos from './pages/Produtos';
import QuemSomos from './pages/QuemSomos';


function App() {
  return (
    <Router>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/colecoes" element={<Colecoes />} />
          <Route path="/bags" element={<Bags />} />
          <Route path="/produtos" element={<Produtos />} />
          <Route path="/mais-vendidos" element={<MaisVendidos />} />
          <Route path="/outlet" element={<Outlet />} />
          <Route path="/login" element={<Login />} />
          <Route path="/cadastro" element={<Cadastro />} />
          <Route path="/quem-somos" element={<QuemSomos />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;