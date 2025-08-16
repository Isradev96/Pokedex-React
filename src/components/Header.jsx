import React, { useState } from 'react'
import logo from '../assets/logo.png'
import Button from './Button'
import '../css/Header.css'
import { Link } from 'react-router-dom';
function Header({ resetPagination }) {
  const [query, setQuery] = useState("");

  const handleLogoClick = () => {
    if (resetPagination) {
      resetPagination(); // reinicia offset
      sessionStorage.setItem("offset", "0"); // Guarda en localStorage que estamos en la primera página
      setQuery("");
    } 
  }

  return (
      <header>
        <nav className='maxWidth'>
          <Link to={"/"} onClick={handleLogoClick}>
          <img src={logo} alt="logo" />
          </Link>
          <div className="search-container">
            <input type="text" placeholder="Search by name or ID" value={query} onChange={(e) => setQuery(e.target.value)}/>
            <Link to={`/${query}`}>
            <Button label={"Search"} />
            </Link>
          </div> 
        </nav>
      </header>
  )
}

export default Header