import React, { useState, useCallback } from 'react';
import { useAuth } from '../hooks/useAuth';

interface NavbarProps {
  onNavigate: (path: string) => void;
  currentPath: string;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentPath }) => {
  const { isAuthenticated, logout, user } = useAuth();

  return (
    <nav className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-500 text-white shadow-2xl sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-8">
            <h1 
              onClick={() => onNavigate('/products')}
              className="text-2xl font-bold flex items-center gap-2 cursor-pointer hover:scale-105 transition-transform"
            >
              <span className="text-3xl">🛍</span>
              ShopZone
            </h1>
            <div className="hidden md:flex gap-4">
              <button
                onClick={() => onNavigate('/products')}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  currentPath === '/products' || currentPath.startsWith('/products/')
                    ? 'bg-white/30 backdrop-blur-sm'
                    : 'hover:bg-white/20'
                }`}
              >
                Products
              </button>
              {isAuthenticated && (
                <button
                  onClick={() => onNavigate('/dashboard')}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    currentPath === '/dashboard'
                      ? 'bg-white/30 backdrop-blur-sm'
                      : 'hover:bg-white/20'
                  }`}
                >
                  Dashboard
                </button>
              )}
            </div>
          </div>
          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <div className="flex items-center gap-3">
                <span className="hidden sm:block bg-white/20 px-4 py-2 rounded-lg backdrop-blur-sm">
                  👤 {user?.username}
                </span>
                <button
                  onClick={() => {
                    logout();
                    onNavigate('/products');
                  }}
                  className="bg-white text-purple-600 px-5 py-2 rounded-lg font-semibold hover:bg-purple-50 transition-all"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                onClick={() => onNavigate('/login')}
                className="bg-white text-purple-600 px-5 py-2 rounded-lg font-semibold hover:bg-purple-50 transition-all"
              >
                Login
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;