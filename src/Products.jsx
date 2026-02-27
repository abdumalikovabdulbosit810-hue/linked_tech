import React from 'react';
import new1 from './assets/new1.png';
import new2 from './assets/new2.png';
import new3 from './assets/new3.png';
import new4 from './assets/new4.png';
import new5 from './assets/new5.png';
import new6 from './assets/new6.png';

const PopularProducts = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <div className="text-center mb-10">
        <p className="text-pink-400 font-bold uppercase text-[10px] tracking-widest">New Products</p>
        <h2 className="text-3xl font-bold text-slate-800">Popular Products</h2>
      </div>

      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        
        <li className="border border-gray-100 p-6">
          <p className="text-[11px] text-gray-400 mb-4">Get up to 10% off Today Only!</p>
          <div className="bg-[#f9f9f9] h-60 flex items-center justify-center mb-4">
            <img src={new1} alt="Apple Mouse" className="h-40 object-contain" />
          </div>
          <h3 className="font-bold text-slate-800">Apple Mouse</h3>
          <p className="font-bold text-sm">$ 249.99 <span className="text-gray-400 line-through text-xs ml-2">$ 249.99</span></p>
          <div className="text-red-500">★★★★★</div>
        </li>

        <li className="border border-gray-100 p-6">
          <p className="text-[11px] text-gray-400 mb-4">Get up to 20% off Today Only!</p>
          <div className="bg-[#f9f9f9] h-60 flex items-center justify-center mb-4">
            <img src={new2} alt="Black Speaker" className="h-40 object-contain" />
          </div>
          <h3 className="font-bold text-slate-800">Black iPhone Speaker</h3>
          <p className="font-bold text-sm">$ 249.99 <span className="text-gray-400 line-through text-xs ml-2">$ 249.99</span></p>
          <div className="text-red-500">★★★★★</div>
        </li>

        <li className="border border-gray-100 p-6">
          <p className="text-[11px] text-gray-400 mb-4">Get up to 50% off Today Only!</p>
          <div className="bg-[#f9f9f9] h-60 flex items-center justify-center mb-4">
            <img src={new3} alt="Keyboard" className="h-40 object-contain" />
          </div>
          <h3 className="font-bold text-slate-800">iOS Keyboard</h3>
          <p className="font-bold text-sm">$ 249.99 <span className="text-gray-400 line-through text-xs ml-2">$ 249.99</span></p>
          <div className="text-red-500">★★★★☆</div>
        </li>

        <li className="border border-gray-100 p-6">
          <p className="text-[11px] text-gray-400 mb-4">Get up to 50% off Today Only!</p>
          <div className="bg-[#f9f9f9] h-60 flex items-center justify-center mb-4">
            <img src={new4} alt="Macbook" className="h-40 object-contain" />
          </div>
          <h3 className="font-bold text-slate-800">Macbook Pro</h3>
          <p className="font-bold text-sm">$ 2049.99 <span className="text-gray-400 line-through text-xs ml-2">$ 249.99</span></p>
          <div className="text-red-500">★★★★☆</div>
        </li>

        <li className="border border-gray-100 p-6">
          <p className="text-[11px] text-gray-400 mb-4">Get up to 50% off Today Only!</p>
          <div className="bg-[#f9f9f9] h-60 flex items-center justify-center mb-4">
            <img src={new5} alt="Headphone" className="h-40 object-contain" />
          </div>
          <h3 className="font-bold text-slate-800">Black Headphone</h3>
          <p className="font-bold text-sm">$ 249.99 <span className="text-gray-400 line-through text-xs ml-2">$ 249.99</span></p>
          <div className="text-red-500">★★★★☆</div>
        </li>

        <li className="border border-gray-100 p-6">
          <p className="text-[11px] text-gray-400 mb-4">Get up to 50% off Today Only!</p>
          <div className="bg-[#f9f9f9] h-60 flex items-center justify-center mb-4">
            <img src={new6} alt="Speaker" className="h-40 object-contain" />
          </div>
          <h3 className="font-bold text-slate-800">iPhone Speaker</h3>
          <p className="font-bold text-sm">$ 249.99 <span className="text-gray-400 line-through text-xs ml-2">$ 249.99</span></p>
          <div className="text-red-500">★★★★☆</div>
        </li>

      </ul>

      <div className="text-center mt-12">
        <button className="font-bold uppercase text-xs tracking-widest border-b-2 border-slate-800 pb-1">
          View All →
        </button>
      </div>
    </section>
  );
};

export default PopularProducts;