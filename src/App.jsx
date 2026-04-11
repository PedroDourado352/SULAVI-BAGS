

import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Cadastro from './Cadastro';


function App() {
  return (
    <Router>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/colecoes" element={<Colecoes />} />
          <Route path="/bags" element={<Bags />} />
          <Route path="/produtos" element={<Produtos />} />
          <Route path="/mais-vendidos" element={<MaisVendidos />} />
          <Route path="/outlet" element={<Outlet />} />
          <Route path="/login" element={<Login />} />
          <Route path="/cadastro" element={<Cadastro />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;