import React from 'react';
import logo2 from './assets/logo2.svg';
import icon1 from './assets/icon1.svg';
import icon2 from './assets/icon2.svg';
import icon3 from './assets/icon3.svg';
import icon4 from './assets/icon4.svg'; 
import icon5 from './assets/icon5.svg';

const Footer = () => {
  return (
    <footer className="bg-[#05111a] text-white py-20 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
        
        <div className="lg:col-span-1 space-y-6">
          <div className="flex flex-col items-start gap-2">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center">
                <img src={logo2} alt="Linkedtech Logo" />
            </div>
          </div>
          <p className="text-gray-400 text-xs leading-relaxed max-w-[200px]">
            STORE - worldwide fashion store since 1978. We sell over 1000+ branded products on our web-site.
          </p>
        </div>

        <div>
          <h3 className="font-bold text-sm uppercase mb-6 tracking-wider">Information</h3>
          <ul className="space-y-4 text-gray-400 text-xs">
            <li className="hover:text-blue-400 cursor-pointer transition-colors">New Collection</li>
            <li className="hover:text-blue-400 cursor-pointer transition-colors">About Store</li>
            <li className="hover:text-blue-400 cursor-pointer transition-colors">Contact Us</li>
            <li className="hover:text-blue-400 cursor-pointer transition-colors">Latest News</li>
            <li className="hover:text-blue-400 cursor-pointer transition-colors">Our Sitemap</li>
            <li className="hover:text-blue-400 cursor-pointer transition-colors">Orders History</li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-sm uppercase mb-6 tracking-wider">Footer Menu</h3>
          <ul className="space-y-4 text-gray-400 text-xs">
            <li className="hover:text-blue-400 cursor-pointer transition-colors">Instagram profile</li>
            <li className="hover:text-blue-400 cursor-pointer transition-colors">New Collection</li>
            <li className="hover:text-blue-400 cursor-pointer transition-colors">Contact Us</li>
            <li className="hover:text-blue-400 cursor-pointer transition-colors">Latest News</li>
            <li className="hover:text-blue-400 cursor-pointer transition-colors">Terms & Conditions</li>
            <li className="hover:text-blue-400 cursor-pointer transition-colors">Purchase Theme</li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-sm uppercase mb-6 tracking-wider">Useful Links</h3>
          <ul className="space-y-4 text-gray-400 text-xs">
            <li className="hover:text-blue-400 cursor-pointer transition-colors">Instagram profile</li>
            <li className="hover:text-blue-400 cursor-pointer transition-colors">New Collection</li>
            <li className="hover:text-blue-400 cursor-pointer transition-colors">Contact Us</li>
            <li className="hover:text-blue-400 cursor-pointer transition-colors">Latest News</li>
            <li className="hover:text-blue-400 cursor-pointer transition-colors">Terms & Conditions</li>
            <li className="hover:text-blue-400 cursor-pointer transition-colors">Purchase Theme</li>
          </ul>
        </div>

        <div className="space-y-6">
          <h3 className="font-bold text-sm uppercase tracking-wider">About the Store</h3>
          <p className="text-gray-400 text-xs leading-relaxed">
            STORE - worldwide fashion store since 1978. We sell over 1000+ branded products on our web-site.
          </p>
          
          <div className="flex gap-4 text-gray-400">
             <span className="hover:text-white cursor-pointer transition-colors"><img src={icon1} alt="icon1" className="w-5 h-5" /></span>
             <span className="hover:text-white cursor-pointer transition-colors"><img src={icon2} alt="icon2" className="w-5 h-5" /></span>
             <span className="hover:text-white cursor-pointer transition-colors"><img src={icon3} alt="icon3" className="w-5 h-5" /></span>
             <span className="hover:text-white cursor-pointer transition-colors"><img src={icon4} alt="icon4" className="w-5 h-5" /></span>
             <span className="hover:text-white cursor-pointer transition-colors"><img src={icon5} alt="icon5" className="w-5 h-5" /></span>
          </div>

          <div className="pt-4">
            <button className="flex items-center gap-2 text-xs text-gray-400 hover:text-white transition-colors">
              <span>🌐</span> English <span>⌄</span>
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;