import React, { useRef } from 'react';
import { assets } from '../assets/assets';
import { useAppContext } from '../context/AppContext';

const Header = () => {
  const { setInput, input } = useAppContext();
  const inputRef = useRef();

  const onClear = () => {
    setInput('');
    inputRef.current.value = '';
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    setInput(inputRef.current.value);
  };

  return (
    <div className="relative mx-4 sm:mx-16 xl:mx-24 py-20 overflow-hidden">
      {/* Layered Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-300 via-teal-400 to-blue-500 opacity-20 blur-3xl z-[-2]" />
      <div className="absolute inset-0 bg-gradient-to-tl from-pink-300 via-purple-300 to-indigo-400 opacity-15 blur-2xl z-[-1]" />

      {/* Animated Petals and Sparkles */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Petals */}
        <div className="petal absolute w-6 h-6 bg-pink-400 rounded-full opacity-40 animate-float delay-100" style={{ left: '10%', top: '15%' }}></div>
        <div className="petal absolute w-8 h-8 bg-rose-300 rounded-full opacity-35 animate-float delay-200" style={{ left: '15%', top: '50%' }}></div>
        <div className="petal absolute w-5 h-5 bg-purple-300 rounded-full opacity-45 animate-float delay-300" style={{ right: '10%', top: '25%' }}></div>
        <div className="petal absolute w-7 h-7 bg-pink-500 rounded-full opacity-40 animate-float delay-400" style={{ right: '20%', top: '60%' }}></div>
        <div className="petal absolute w-4 h-4 bg-teal-300 rounded-full opacity-50 animate-float delay-500" style={{ left: '30%', top: '70%' }}></div>
        <div className="petal absolute w-6 h-6 bg-indigo-300 rounded-full opacity-35 animate-float delay-600" style={{ right: '30%', top: '40%' }}></div>
        
        {/* Sparkles */}
        <div className="sparkle absolute w-2 h-2 bg-white rounded-full opacity-60 animate-sparkle delay-100" style={{ left: '25%', top: '30%' }}></div>
        <div className="sparkle absolute w-3 h-3 bg-yellow-200 rounded-full opacity-50 animate-sparkle delay-300" style={{ right: '15%', top: '50%' }}></div>
        <div className="sparkle absolute w-2 h-2 bg-white rounded-full opacity-70 animate-sparkle delay-500" style={{ left: '40%', top: '20%' }}></div>
      </div>

      {/* Main Content */}
      <div className="text-center bg-white/60 backdrop-blur-lg border border-white/30 shadow-xl rounded-2xl px-6 py-12 relative z-10">
        {/* Pill */}
        <div className="inline-flex items-center justify-center gap-2 px-6 py-2 mb-6 border border-green-500/50 bg-green-100/60 text-green-800 rounded-full text-sm font-semibold animate-pulse shadow-sm">
          <p>New: AI Feature Integrated</p>
          <img src={assets.star} className="w-4 animate-spin-slow" alt="star" />
        </div>

        {/* Heading */}
        <h1 className="text-4xl sm:text-6xl font-extrabold text-gray-900 leading-tight tracking-tight">
          Let's Create <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-teal-500">Blogging</span><br />
          Platform
        </h1>

        {/* Description */}
        <p className="my-6 sm:my-8 max-w-2xl mx-auto text-gray-700 text-sm sm:text-base font-medium">
          Create, share, and grow with your own blogging space. Built to empower your voice and creativity without limitations.
        </p>

        {/* Search Bar */}
        <form onSubmit={onSubmitHandler} className="flex max-w-xl mx-auto border border-gray-200 bg-white/80 backdrop-blur-sm rounded-full overflow-hidden shadow-md focus-within:ring-4 focus-within:ring-green-300 transition-all duration-300">
          <input
            ref={inputRef}
            type="text"
            placeholder="Search for blogs..."
            className="w-full px-5 py-3 outline-none text-sm text-gray-800 placeholder-gray-400 focus:placeholder-opacity-75 transition-all duration-300"
            required
          />
          <button
            type="submit"
            className="bg-gradient-to-r from-green-500 to-teal-500 text-white px-8 py-3 rounded-full hover:from-green-600 hover:to-teal-600 transition-all duration-300 font-medium">
            Search
          </button>
        </form>
      </div>

      {/* Clear Search Button */}
      <div className="text-center mt-6">
        {input && (
          <button
            onClick={onClear}
            className="border border-gray-300 bg-white/50 backdrop-blur-sm text-gray-700 text-xs font-medium py-2 px-4 rounded-full shadow-md hover:bg-gray-100 transition-all duration-300">
            Clear Search
          </button>
        )}
      </div>

      {/* Gradient image */}
      <img
        src={assets.gradientBackground}
        alt=""
        className="absolute -top-24 -z-20 opacity-50 w-full pointer-events-none"
      />

      {/* Custom CSS for animations */}
      <style jsx>{`
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-sparkle {
          animation: sparkle 4s ease-in-out infinite;
        }
        .animate-spin-slow {
          animation: spin 8s linear infinite;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(15deg); }
        }
        @keyframes sparkle {
          0%, 100% { opacity: 0.6; transform: scale(1); }
          50% { opacity: 0.2; transform: scale(1.5); }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .personality {
          font-size: 1rem;
          font-weight: 500;
          color: #4a5568;
          margin-top: 1rem;
        }
        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
        .delay-400 { animation-delay: 0.4s; }
        .delay-500 { animation-delay: 0.5s; }
        .delay-600 { animation-delay: 0.6s; }
      `}</style>
    </div>
  );
};

export default Header;
