import './CountryDetails.css'
import { useNavigate, useLocation } from "react-router-dom";
import { FaPlay, FaCaretDown } from 'react-icons/fa'
import { useState } from "react";

export default function CountryDetails() {
  const navigate = useNavigate();
  const location = useLocation();
  const country = location.state;
  const [isOpened, setIsOpened] = useState(false);
  return (
    <>
      <div className="country-container">
        <div className="tags">
          <button onClick={() => navigate('/')}>Home</button>
          <p>/</p>
          <p>{country?.name?.common}</p>
        </div>
        <h1>{country?.name?.common}</h1>
        <div className="country-content">
          <img src={country?.flags?.png} className="country-flag" />
          <div className="country-informations">
            <button onClick={() => setIsOpened(!isOpened)}>
              {isOpened ?
                (
                  <>
                    <div className="shower">
                      <span><FaCaretDown /></span>
                      <p>Flag Description</p>
                    </div>
                    <p id="flag-description">{country?.flags?.alt}</p>
                  </>
                ) :
                (
                  <>
                    <div className="shower">
                      <FaPlay />
                      <p>Flag Description</p>
                    </div>
                  </>
                )
              }
            </button>
            <p><span>Region: </span>{country?.region}</p>
            <p><span>Capital: </span>{country?.capital}</p>
            <p><span>Population: </span>{country?.population}</p>
          </div>
        </div>
      </div>
      <p id="last-alg">© 2023 PraizTech. All rights reserved.</p>
    </>
  )
}