import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { AgendamentoPage } from './pages/AgendamentoPage';
import { HomePage } from './pages/HomePage';
import { MotosPage } from './pages/MotosPage';
import { OficinaPage } from './pages/OficinaPage';
import { PecasPage } from './pages/PecasPage';
import { SobrePage } from './pages/SobrePage';

export function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/avelloz" element={<MotosPage />} />
          <Route path="/pecas" element={<PecasPage />} />
          <Route path="/oficina" element={<OficinaPage />} />
          <Route path="/agendamento" element={<AgendamentoPage />} />
          <Route path="/sobre" element={<SobrePage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
