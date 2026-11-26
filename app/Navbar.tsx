"use client";

import { useState } from 'react';

export default function VarsityAccom() {
  // State to control the Sign-In modal
  const [isSignInOpen, setIsSignInOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      
      {/* ================= NAVBAR ================= */}
      <nav className="flex items-center justify-between px-8 py-4 bg-white border-b border-gray-200">
        <div className="text-2xl font-bold text-blue-600">
          VarsityAccom
        </div>
        
        <div className="flex items-center gap-6">
          <a href="#" className="text-gray-600 hover:text-gray-900 font-medium">
            Home
          </a>
          <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md font-medium transition-colors">
            + List your Res
          </button>
          
          {/* This button triggers the modal */}
          <button 
            onClick={() => setIsSignInOpen(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md font-medium transition-colors"
          >
            Sign In
          </button>
        </div>
      </nav>

      {/* ================= HERO SECTION ================= */}
      <main className="flex flex-col items-center pt-20 pb-12 px-4">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 text-center">
          Find your perfect Res
        </h1>
        <p className="text-lg text-gray-600 mb-8 text-center">
          Search across all major universities in South Africa.
        </p>
        
        <div className="w-full max-w-2xl relative">
          <input 
            type="text" 
            placeholder="Search by university name (e.g. TUT, Cape Town, Wits)..." 
            className="w-full px-6 py-4 rounded-lg border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-700"
          />
        </div>
      </main>

      {/* ================= BROWSE SECTION ================= */}
      <section className="max-w-5xl mx-auto px-4 pb-20">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Browse by University</h2>
          <a href="#" className="text-blue-600 hover:underline">
            All Universities
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1 */}
          <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
            <h3 className="text-xl font-bold text-gray-800">North-West University</h3>
            <p className="text-gray-500 mb-4">Potchefstroom, North West</p>
            <div className="text-sm text-gray-700 font-medium mb-2">Campuses:</div>
            <div className="bg-gray-50 p-3 rounded text-gray-600 border border-gray-100 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-500"></span>
              Potchefstroom Campus
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
            <h3 className="text-xl font-bold text-gray-800">Rhodes University</h3>
            <p className="text-gray-500 mb-4">Makhanda, Eastern Cape</p>
            <div className="text-sm text-gray-700 font-medium mb-2">Campuses:</div>
            <div className="bg-gray-50 p-3 rounded text-gray-600 border border-gray-100 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-500"></span>
              Main Campus
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
            <h3 className="text-xl font-bold text-gray-800">University of Fort Hare</h3>
            <p className="text-gray-500 mb-4">Alice, Eastern Cape</p>
            <div className="text-sm text-gray-700 font-medium mb-2">Campuses:</div>
            <div className="bg-gray-50 p-3 rounded text-gray-600 border border-gray-100 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-500"></span>
              Alice Campus
            </div>
          </div>

          {/* Card 4 */}
          <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
            <h3 className="text-xl font-bold text-gray-800">University of Limpopo</h3>
            <p className="text-gray-500 mb-4">Polokwane, Limpopo</p>
            <div className="text-sm text-gray-700 font-medium mb-2">Campuses:</div>
            <div className="bg-gray-50 p-3 rounded text-gray-600 border border-gray-100 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-500"></span>
              Main Campus
            </div>
          </div>
        </div>
      </section>

      {/* ================= SIGN IN MODAL ================= */}
      {/* This only shows if isSignInOpen is true */}
      {isSignInOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 px-4">
          <div className="bg-white p-8 rounded-xl shadow-xl w-full max-w-md relative">
            
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Welcome Back
            </h2>
            
            <form onSubmit={(e) => {
              e.preventDefault(); 
              alert("Sign in button clicked! (Database connection goes here)");
              setIsSignInOpen(false); 
            }} className="flex flex-col gap-4">
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input 
                  type="email" 
                  required
                  placeholder="you@example.com"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                <input 
                  type="password" 
                  required
                  placeholder="••••••••"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <button 
                type="submit" 
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-md mt-4 transition-colors"
              >
                Log In
              </button>
            </form>

            {/* Close Button */}
            <button 
              onClick={() => setIsSignInOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl leading-none"
            >
              &times;
            </button>
            
          </div>
        </div>
      )}

    </div>
  );
}