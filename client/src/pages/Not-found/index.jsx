import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const NotFoundPage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-50 to-gray-200 text-gray-800 px-4">
      {/* 404 Number */}
      <h1 className="text-8xl font-extrabold text-gray-900 drop-shadow-md">404</h1>

      {/* Message */}
      <p className="text-2xl mt-4 font-semibold">Oops! Page not found.</p>
      <p className="text-gray-500 mt-2 text-center max-w-md">
        The page you’re looking for doesn’t exist or has been moved.
      </p>

       

      {/* Back Button */}
      <Link
        to="/shop/home"
        className="mt-8 inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-gray-900 text-white font-medium hover:bg-gray-700 transition-all duration-200"
      >
        <ArrowLeft size={20} />
        Go Home
      </Link>
    </div>
  );
};

export default NotFoundPage;
