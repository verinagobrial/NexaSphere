import React from 'react';
import { Link } from 'react-router-dom';
import { FiHome, FiSearch } from 'react-icons/fi';

const NotFoundPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 py-12">
      <div className="container mx-auto px-4 text-center">
        {/* 404 Number */}
        <div className="relative mb-8">
          <div className="text-9xl font-bold text-gray-200 dark:text-gray-800 opacity-50">404</div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-6xl font-bold text-red-500">404</div>
          </div>
        </div>

        {/* Message */}
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
          Page Not Found
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-md mx-auto">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Link
            to="/"
            className="inline-flex items-center justify-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors"
          >
            <FiHome className="mr-2" />
            Go Back Home
          </Link>
          <Link
            to="/services"
            className="inline-flex items-center justify-center px-6 py-3 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-semibold transition-colors"
          >
            <FiSearch className="mr-2" />
            Browse Services
          </Link>
        </div>

        {/* Helpful Links */}
        <div className="max-w-md mx-auto">
          <p className="text-gray-500 dark:text-gray-400 mb-4">You might be looking for:</p>
          <div className="grid grid-cols-2 gap-4">
            <Link to="/services" className="text-blue-600 dark:text-blue-400 hover:underline">Services</Link>
            <Link to="/portfolio" className="text-blue-600 dark:text-blue-400 hover:underline">Portfolio</Link>
            <Link to="/blog" className="text-blue-600 dark:text-blue-400 hover:underline">Blog</Link>
            <Link to="/contact" className="text-blue-600 dark:text-blue-400 hover:underline">Contact</Link>
          </div>
        </div>

        {/* Decorative Element */}
        <div className="mt-12">
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;