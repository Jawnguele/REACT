import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
      <div>
        <NavLink to="/">
          <h3 className="text-2xl font-bold text-pink-600">Home</h3>
        </NavLink>
        <NavLink to="/About">
          <h3 className="hover:text-pink-600">About</h3>
        </NavLink>
        <NavLink to="/Details">
          <h3>Details</h3>
        </NavLink>
        <NavLink to="/Items">
          <h3>Items</h3>
        </NavLink>
      </div>
    </div>
  );
}

export default Navbar