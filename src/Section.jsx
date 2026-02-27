import React from 'react';
import kalonka from './assets/kalonka.png';
import cl_logo1 from './assets/cl_logo1.svg';
import cl_logo2 from './assets/cl_logo2.svg';
import cl_logo3 from './assets/cl_logo3.svg';
import cl_logo4 from './assets/cl_logo4.svg';
const HeroSection = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-12 font-sans overflow-hidden">
      <div className="flex flex-col md:flex-row items-center justify-between gap-10">
        
        <div className="flex-1 space-y-6 text-center md:text-left z-10">
          <span className="text-pink-400 font-bold uppercase tracking-widest text-sm">
            Favorite Brands
          </span>
          
          <h1 className="text-4xl md:text-6xl font-bold text-slate-800 leading-[1.1]">
            <span className="bg-[#eef7ff] px-2 inline-block">An exciting place</span> <br />
            for the whole family <br />
            to shop.
          </h1>
          
          <p className="text-gray-500 max-w-md mx-auto md:mx-0 leading-relaxed text-lg">
            The standard chunk of Lorem Ipsum used since the 1500s is 
            reproduced below for those interested.
          </p>
          
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 pt-4">
            <button className="bg-[#2b87c8] hover:bg-[#1e6da5] active:scale-95 transition-all text-white px-10 py-4 rounded-sm font-semibold uppercase text-xs tracking-[2px] shadow-md">
              Shop Now
            </button>
            
            <div className="flex items-center gap-3">
              <span className="text-2xl font-bold text-slate-800">$ 249.99</span>
              <span className="text-gray-400 line-through text-base">$ 249.99</span>
            </div>
          </div>
        </div>

        <div className="flex-1 relative flex justify-center items-center">
          <div className="relative z-10 w-full max-w-[550px]">
             <img 
               src={kalonka} 
               alt="Speaker" 
               className="w-full h-auto object-contain drop-shadow-2xl scale-110" 
             />
          </div>
          <div className="absolute inset-0 pointer-events-none -z-10 bg-blue-100/40 rounded-full blur-[100px] transform translate-x-10"></div>
        </div>
      </div>

      <div className="mt-24 border-t border-gray-100 pt-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 items-center">
          
          <div className="flex justify-center grayscale hover:grayscale-0 opacity-50 hover:opacity-100 transition-all duration-300 cursor-pointer">
             <img src={cl_logo1} alt="Brand 1" className="h-8 md:h-10 object-contain" />
          </div>

          <div className="flex justify-center grayscale hover:grayscale-0 opacity-50 hover:opacity-100 transition-all duration-300 cursor-pointer">
             <img src={cl_logo2} alt="Brand 2" className="h-8 md:h-10 object-contain" />
          </div>

          <div className="flex justify-center grayscale hover:grayscale-0 opacity-50 hover:opacity-100 transition-all duration-300 cursor-pointer">
             <img src={cl_logo3} alt="Brand 3" className="h-8 md:h-10 object-contain" />
          </div>

              <div className="flex justify-center grayscale hover:grayscale-0 opacity-50 hover:opacity-100 transition-all duration-300 cursor-pointer">
             <img src={cl_logo4} alt="Brand 4" className="h-8 md:h-10 object-contain" />
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;