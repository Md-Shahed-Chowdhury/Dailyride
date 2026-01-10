import React from 'react';
import { Navbar } from './Navbar';
import { useLocation } from 'react-router-dom';

export const Layout = ({ children }) => {
  const location = useLocation();
  const isAuthPage = ['/login', '/signup'].includes(location.pathname);

  // Maybe we don't show the main navbar on login/signup? User said Login/Signup should be minimal. 
  // We can keep the navbar but maybe hide some links. 
  // For now I'll just keep the navbar everywhere for consistency, handling state inside Navbar.

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex flex-col">
      <Navbar />
      <main className="flex-grow">
        {children}
      </main>
      <footer className="bg-white border-t border-slate-100 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-slate-500 text-sm">
          <p>&copy; {new Date().getFullYear()} NittoJatra. Safe & Reliable Daily Commutes.</p>
        </div>
      </footer>
    </div>
  );
};
