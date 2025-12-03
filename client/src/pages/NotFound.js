import React from 'react';
import { Link } from 'react-router-dom';
import { FaHome, FaExclamationTriangle } from 'react-icons/fa';

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4">
      <div className="text-center max-w-md w-full">
        <div className="mb-8">
          <FaExclamationTriangle className="text-6xl md:text-8xl text-yellow-500 mx-auto mb-4" />
          <h1 className="text-6xl md:text-8xl font-bold text-gray-900 dark:text-white mb-4">404</h1>
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-700 dark:text-gray-300 mb-4">
            Page Not Found
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Oops! The page you're looking for doesn't exist. It might have been moved or deleted.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="btn btn-primary px-6 py-3 text-lg inline-flex items-center justify-center gap-2"
          >
            <FaHome /> Go Home
          </Link>
          <button
            onClick={() => window.history.back()}
            className="btn btn-secondary px-6 py-3 text-lg"
          >
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;



