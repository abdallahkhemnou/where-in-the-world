import './Header.css'
import logo from "../../assets/logo.svg";
import { FaSearch } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom';
export default function Header({ isDark, setIsDark, searchTerm, setSearchTerm }) {
  const navigate = useNavigate();
  return (
    
    <div className="header-container">
      <img src={logo} id="header-logo" onClick={() => navigate(`/`)} />
      <input 
        placeholder='Search for a country...' 
        type='text' 
        id='search-bar'
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <FaSearch id="search-icon" />
      <div className="back-ground">
        <input type="checkbox" id='transformer' onChange={() => setIsDark(!isDark)}/>
        <h2>dark theme</h2>
      </div>
    </div>

  );
};