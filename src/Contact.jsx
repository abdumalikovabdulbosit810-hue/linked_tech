import React from 'react';

const ContactSection = () => {
  return (
    <section className="bg-[#f8fbfe] py-20 px-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
        
        <div className="flex-1 space-y-4 text-center md:text-left">
          <span className="text-pink-400 font-bold uppercase text-[10px] tracking-[0.2em]">
            User Contact
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
            Contact Us for those interested.
          </h2>
          <p className="text-gray-400 text-sm max-w-md mx-auto md:mx-0 leading-relaxed">
            The standard chunk of Lorem Ipsum used since the 1500s is 
            reproduced below for those interested.
          </p>
        </div>

        <div className="flex-1 w-full max-w-xl">
          <form className="flex shadow-sm" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Enter your email address" 
              className="w-full px-6 py-4 border border-gray-100 outline-none text-sm text-gray-600 focus:ring-1 focus:ring-blue-100"
            />
            <button 
              type="submit" 
              className="bg-[#2b87c8] hover:bg-[#1e6da5] active:scale-95 transition-all text-white px-8 py-4 font-bold uppercase text-[12px] tracking-wider whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
        </div>

      </div>
    </section>
  );
};

export default ContactSection;