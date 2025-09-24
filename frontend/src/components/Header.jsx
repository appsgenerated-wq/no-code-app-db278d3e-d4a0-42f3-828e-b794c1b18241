import React from 'react';
import { Link } from 'react-router-dom';
import Button from './Button';
import { useAuth } from '../context/AuthContext';
import { SparklesIcon } from '@heroicons/react/24/solid';

const Header = () => {
  const { user, logout } = useAuth();

  return (
    <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-blue-600">
            <SparklesIcon className="h-7 w-7"/>
            <span>FlavorFiesta</span>
          </Link>
          
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-gray-600 hover:text-gray-900 transition-colors">Features</a>
            <Link to="/dashboard" className="text-gray-600 hover:text-gray-900 transition-colors">Recipes</Link>
          </nav>
          
          <div className="flex items-center space-x-2 sm:space-x-4">
            {user ? (
              <>
                <Button href="/dashboard" variant="secondary" size="sm">Dashboard</Button>
                <Button variant="outline" size="sm" onClick={logout}>Logout</Button>
              </>
            ) : (
              <>
                <Button href="/login" variant="secondary" size="sm">Sign In</Button>
                <Button href="/register" size="sm">Get Started</Button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;