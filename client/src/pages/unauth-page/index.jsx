import React from "react";
import { Link } from "react-router-dom";
import { ShieldAlert } from "lucide-react";

const UnauthPage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 text-gray-800">
      <ShieldAlert className="w-16 h-16 text-red-500 mb-4" />
      <h1 className="text-3xl font-bold mb-2">Unauthorized Access</h1>
      <p className="text-gray-600 mb-6 text-center max-w-md">
        You don’t have permission to view this page. Please log in with the
        correct account to continue.
      </p>
      <Link
        to="/shop/home"
        className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
      >
        Go to Home
      </Link>
    </div>
  );
};

export default UnauthPage;
