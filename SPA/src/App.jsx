import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/NavBar/Navbar';
import Footer from './components/Footer/Footer';
import Home from './pages/Home/Home';
import Sobre from './pages/Sobre/Sobre';
import Contato from './pages/Contato/Contato';
import Produtos from './pages/Servicos/Produtos';
import Extra from './pages/Extra/Extra';
import NotFound from './pages/NotFound/NotFound';


function App() {
  return (
    <BrowserRouter>
    <Navbar />
    <main style={{ margineight: '80vh', padding: '20px' }}>
      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/sobre" element={<Sobre />} />
        <Route path="/contato" element={<Contato />} />
        <Route path="/produtos" element={<Produtos />} />
        <Route path="/extra" element={<Extra />} />
        <Route path="*" element={<NotFound />} />
        
      </Routes>
    </main>
    <Footer />
  </BrowserRouter>
  );
}

export default App;
