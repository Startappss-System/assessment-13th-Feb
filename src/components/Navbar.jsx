import React from 'react'
import { NavLink } from 'react-router-dom'
import './Navbar.css'
const Navbar = () => {
  return (
   
      <header className="header">
      <div className="header-left">
     
        <nav className="header-nav">
          <NavLink className={({ isActive }) => isActive ? "header-link active" : "header-link"} to="/">Books</NavLink>
          <NavLink className={({ isActive }) => isActive ? "header-link active" : "header-link"} to="/spells ">Spells</NavLink>
          <NavLink className={({ isActive }) => isActive ? "header-link active" : "header-link"} to="/characters">Charaters</NavLink>
          <NavLink className={({ isActive }) => isActive ? "header-link active" : "header-link"} to="/houses">Houses</NavLink>
      
        </nav>
      </div>
    </header>
  )
}

export default Navbar