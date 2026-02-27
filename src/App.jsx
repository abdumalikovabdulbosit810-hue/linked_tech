import React from 'react';
import logo from './assets/logo.svg';
import Group1 from './assets/Group1.svg';
import Group2 from './assets/Group2.svg';
import Group3 from './assets/Group3.svg';

const Header = () => {
  const menuItems = ['HOME', 'ABOUT', 'PRODUCT', 'BLOG', 'SHOP'];

  return (
    <header className="w-full bg-white border-b border-gray-100 px-4 py-3 md:px-10 font-sans">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        <img src={logo} alt="LinkedTech" className="h-8 w-auto cursor-pointer" />

        <nav className="hidden md:flex items-center">
          <ul className="flex items-center gap-8 text-[14px] font-medium text-gray-700">
            {menuItems.map((item) => (
              <li key={item} className="cursor-pointer hover:text-blue-600 active:text-blue-800 transition">
                {item}
              </li>
            ))}
            <li className="cursor-pointer hover:text-blue-600 active:text-blue-800 transition">
              CONTACT US
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-5">
          <img src={Group1} alt="Search" className="h-5 w-5 cursor-pointer hover:opacity-70 transition active:scale-90" />
          
          <div className="relative cursor-pointer hover:opacity-70 transition active:scale-90">
            <img src={Group2} alt="Cart" className="h-5 w-5" />
          </div>

          <div className="cursor-pointer hover:opacity-70 transition active:scale-95">
            <img src={Group3} alt="User" className="h-9 w-9" />
          </div>
        </div>

      </div>
    </header>
  );
};

export default Header;