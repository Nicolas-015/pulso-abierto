import { Link, Route, Routes } from 'react-router-dom';
import SearchPage from './pages/SearchPage';
import DetailPage from './pages/DetailPage';
export default function App() { return <><nav className="topbar" aria-label="Navegación principal"><Link to="/" className="brand">◉ Pulso Abierto</Link></nav><Routes><Route path="/" element={<SearchPage />} /><Route path="/criptomonedas/:id" element={<DetailPage />} /><Route path="*" element={<main className="container"><h1>Página no encontrada</h1><p>La direccion solicitada no existe.</p><Link to="/">Ir a la consulta</Link></main>} /></Routes></>; }
