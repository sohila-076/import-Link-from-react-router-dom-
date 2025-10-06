import React, { useState } from 'react';
import Leaf1 from '../assets/Image/leaf-1.png';
import Leaf2 from '../assets/Image/leaf-2.png';
import '../App.css';
import '../index.css';
import { navLinks } from './data';
import { Link } from 'react-router-dom'; 
import { NavLink } from 'react-router-dom';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const handleLinkClick = () => setMenuOpen(false);

  return (
    <header className="bg-green-950 bg-opacity-50 fixed w-full top-0 left-0 z-50">
      <nav className="container flex items-center justify-between h-16 sm:h-20 px-4">
        <div className="font-Lobster sm:text-2xl text-yellow-400">IndorePlants.</div>

        <div className={`absolute top-0 ${menuOpen ? 'left-0' : 'left-[-100%]'} min-h-[80vh] w-full
            bg-gray-950/80 backdrop-blur-sm flex items-center justify-center duration-300
            lg:static lg:min-h-fit lg:bg-transparent lg:w-auto lg:flex lg:justify-end`}>

          <ul className="flex flex-col items-center gap-8 lg:flex-row lg:gap-6 text-white">
            {navLinks.map(({ id, label }) => (
              <li key={id}>
                <NavLink
                  to={`/${id}`} 
                  
                  onClick={handleLinkClick}
                  className={({isActive})=>
                  `nav-link ${isActive? "text-yellow-400 font-bold  " :""}`}

                >
                  {label}
                </NavLink>
      

              </li>
            ))}
          </ul>

          {/* ديكور ورق شجر - للموبايل فقط */}
          <div className="absolute bottom-0 -right-10 opacity-90 lg:hidden">
            <img src={Leaf1} alt="leaf1" className="w-32" />
          </div>
          <div className="absolute -top-5 -left-5 rotate-90 opacity-90 lg:hidden">
            <img src={Leaf2} alt="leaf2" className="w-32" />
          </div>
        </div>

        {/* زر فتح القائمة للموبايل */}
        <div
          className="text-xl sm:text-3xl cursor-pointer z-50 text-white lg:hidden"
          onClick={toggleMenu}
        >
          <i className={menuOpen ? 'ri-close-line' : 'ri-menu-4-line'}></i>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;

