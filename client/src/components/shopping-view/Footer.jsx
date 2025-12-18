import React from "react";
import { ShoppingCart, Facebook, Twitter, Instagram } from "lucide-react";
import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="px-6 md:px-16 lg:px-24 xl:px-32 w-full bg-gray-200 border-t border-gray-200">
      <div className="flex flex-col md:flex-row items-start justify-center gap-10 py-10 border-b border-gray-300/50">
        {/* Brand Section */}
        <div className="max-w-96">
          <Link
            to="/shop/home"
            className="flex items-center text-green-600 gap-2 mb-4"
          >
            <ShoppingCart className="h-8 w-8 text-green-500" />
            <span className="font-extrabold text-2xl">
              <span className="text-green-500">Urban</span>
              <span className="text-yellow-500">Cart</span>
            </span>
          </Link>

          <p className="text-sm text-gray-600 leading-relaxed">
            UrbanCart is your trusted online destination for high-quality
            products, fast delivery, and a seamless shopping experience.
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-4 mt-5">
            <a
              href="#"
              className="p-2 rounded-full bg-green-100 hover:bg-green-200 transition"
            >
              <Twitter className="h-5 w-5 text-green-600" />
            </a>
            <a
              href="#"
              className="p-2 rounded-full bg-yellow-100 hover:bg-yellow-200 transition"
            >
              <Facebook className="h-5 w-5 text-yellow-600" />
            </a>
            <a
              href="#"
              className="p-2 rounded-full bg-green-100 hover:bg-green-200 transition"
            >
              <Instagram className="h-5 w-5 text-green-600" />
            </a>
          </div>
        </div>

        {/* Links Section */}
        <div className="w-full md:w-1/2 flex flex-wrap md:flex-nowrap justify-between">
          <div>
            <h2 className="font-semibold text-gray-900 mb-4">SHOP</h2>
            <ul className="text-sm text-gray-600 space-y-2">
              <li><Link to="/shop/home">Home</Link></li>
              <li><Link to="/shop/listing">Products</Link></li>
              <li><Link to="/shop/listing">Offers</Link></li>
              <li><Link to="/shop/contactus">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="font-semibold text-gray-900 mb-4">COMPANY</h2>
            <ul className="text-sm text-gray-600 space-y-2">
              <li><Link to="/shop/aboutus">About Us</Link></li>
              <li><Link to="/shop/careers">Careers</Link></li>
              <li><Link to="/shop/privacy">Privacy Policy</Link></li>
              <li><Link to="/shop/terms">Terms & Conditions</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="font-semibold text-gray-900 mb-4">SUPPORT</h2>
            <ul className="text-sm text-gray-600 space-y-2">
              <li><Link to="/shop/faq">FAQs</Link></li>
              <li><Link to="/shop/help">Help Center</Link></li>
              <li><Link to="/shop/returns">Returns</Link></li>
              <li><Link to="/shop/shipping">Shipping Info</Link></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <p className="py-5 text-center text-xs md:text-sm text-gray-500">
        © {new Date().getFullYear()}{" "}
        <span className="font-semibold text-green-600">UrbanCart</span>. All
        Rights Reserved.
      </p>
    </footer>
  )
}
