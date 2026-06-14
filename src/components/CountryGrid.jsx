import './CountryGrid.css'
import CountryCard from './CountryCard.jsx'
import Header from "./Header/Header";
import Footer from "./Footer/Footer";
import { useEffect, useState } from "react";
import axios from 'axios'
import { useNavigate } from 'react-router-dom';
export default function CountryGrid({ currentPage, setCurrentPage, searchTerm, setSearchTerm }) {
  const [countries, setCountries] = useState([]);
  const start = (currentPage - 1) * 20;
  const end = start + 20;
  const visibleCountries = countries.slice(start, end);
  const navigate = useNavigate();
  useEffect(() => { 
    fetch('https://restcountries.com/v3.1/all?fields=name,flags,population,capital,region')
    .then(res => res.json())
    .then(data => setCountries(data));
  },[]);
  return (
    <>
      <h1>where in the world ?</h1>
      {searchTerm &&
        (
          <div className="country-displayer">
            <h3>Suggestions</h3>
            {countries
              .filter((country) => country.name.common.toLowerCase().includes(searchTerm.toLowerCase()))
              .map((country) => (
                <p key={country.name.common} onClick={() => navigate(`/country/${country.name.common}`, { state: country })}>{country.name.common}</p>
              ))
            }
          </div>
        )
      }
      <div className="country-grid">
        {
          visibleCountries.map((country) => {
            return (
              <div className="country-informations" key={country.name.common} onClick={() => navigate(`/country/${country.name.common}`, { state: country })}>
                <img src={country.flags.png} className="country-flag" />
                <p className="country-name">{country.name.common}</p>
              </div>
            )
          })
        }
      </div>
      <Footer currentPage={currentPage} setCurrentPage={setCurrentPage} />
    </>
  )
}