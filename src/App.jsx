import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import CountryGrid from './components/CountryGrid';
import CountryDetails from "./components/CountryDetails";
import { useState, useEffect } from 'react';
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState(1);
  const [isDark, setIsDark] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  useEffect(() => {
   document.body.style.backgroundColor = isDark ? '#1a1a1a' : 'white';
  }, [isDark]);
  return (
    <div className={isDark ? "dark-mode" : ""}>
      <BrowserRouter>
        <Header isDark={isDark} setIsDark={setIsDark} searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        <Routes>
          <Route path="/" element={<CountryGrid currentPage={currentPage} setCurrentPage={setCurrentPage} searchTerm={searchTerm} setSearchTerm={setSearchTerm} />} />
          <Route path="/country/:name" element={<CountryDetails />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;