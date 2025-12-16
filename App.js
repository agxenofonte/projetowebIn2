import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import './App.css';
import Login from './components/login'; // Componente de Login
import Home from './pages/home'; // Página de Home
import FavoritesPage from './pages/FavoritesPage'; // Página de Favoritos

function App() {
  return (
    <Router>
      <Routes>
        {/* Rota para a página de Login */}
        <Route path="/" element={<Login />} />

        {/* Rota para a página inicial (Busca de Pilotos) */}
        <Route path="/home" element={<Home />} />

        {/* Rota para a página de Favoritos */}
        <Route path="/favorites" element={<FavoritesPage />} />
      </Routes>
    </Router>
  );
}

export default App;
