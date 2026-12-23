import React from 'react'
import { Link, NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav>
      <NavLink to={"Men"}>MEN</NavLink>
      <NavLink to={"Women"}>WOMEN</NavLink>
      <NavLink to={"Kids"}>KIDS</NavLink>
      <NavLink to={"Sale"}>SALE</NavLink>
    </nav>
  );
}

export default Navbar