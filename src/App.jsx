import QuemSomos from './QuemSomos';



import './styles/App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Cadastro from './Cadastro';
import { Navbar } from './Components/Navbar';
import { Footer } from './Components/Footer';
import Home from './Home';
import Colecoes from './Colecoes';
import Bags from './Bags';
import Produtos from './Produtos';
import MaisVendidos from './MaisVendidos';
import Outlet from './Outlet';
import Login from './Login';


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