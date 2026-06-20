import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import UniversiteBolum from './pages/UniversiteBolum';
import UniversiteHayati from './pages/UniversiteHayati';
import KariyerIs from './pages/KariyerIs';
import Paylas from './pages/Paylas';
import Admin from './pages/Admin';
import Profil from './pages/Profil';
import Login from './pages/Login';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/universite-bolum" element={<UniversiteBolum />} />
      <Route path="/universite-hayati" element={<UniversiteHayati />} />
      <Route path="/kariyer-is" element={<KariyerIs />} />
      <Route path="/paylas" element={<Paylas />} />
      <Route path="/admin" element={<Admin />} />
      <Route path="/profil" element={<Profil />} />
      <Route path="/login" element={<Login />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
