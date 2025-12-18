import { ShoppingCart } from "lucide-react";
import React from "react";
import { Link, Outlet } from "react-router-dom";

const Authlayout = () => {
  return (
    <div className="flex min-h-screen w-full">
      {/* Left Section */}
      <div className="hidden lg:flex items-center justify-center bg-black w-1/2 px-12">
        <div className="max-w-md text-center text-primary-foreground">
          <h1 className="flex items-center justify-center gap-2 text-4xl font-semibold tracking-tight">
            <span>Welcome to</span>
            <Link to="/shop/home" className="flex items-center gap-2">
              <ShoppingCart className="h-8 w-8 text-green-400" />
              <span className="font-extrabold text-3xl">
                <span className="text-green-400">Urban</span>
                <span className="text-yellow-400">Cart</span>
              </span>
            </Link>
          </h1>

          <p className="mt-3 text-gray-300 text-lg">
            Your style, your store — shop smarter!
          </p>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex flex-1 items-center justify-center bg-background px-4 py-12 sm:px-6 lg:px-8">
        <Outlet />
      </div>
    </div>
  );
};

export default Authlayout;
