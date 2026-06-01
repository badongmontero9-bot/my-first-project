import { Link } from 'react-router';
import { Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-white text-lg font-bold mb-4">TechStore</h3>
            <p className="text-sm">
              Your one-stop shop for the latest technology and electronics.
            </p>
            <div className="flex gap-4 mt-4">
              <Facebook className="h-5 w-5 cursor-pointer hover:text-white" />
              <Twitter className="h-5 w-5 cursor-pointer hover:text-white" />
              <Instagram className="h-5 w-5 cursor-pointer hover:text-white" />
              <Youtube className="h-5 w-5 cursor-pointer hover:text-white" />
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-white">
                  All Products
                </Link>
              </li>
              <li>
                <Link to="/" className="hover:text-white">
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link to="/" className="hover:text-white">
                  Best Sellers
                </Link>
              </li>
              <li>
                <Link to="/" className="hover:text-white">
                  Deals
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-white">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/" className="hover:text-white">
                  Shipping Info
                </Link>
              </li>
              <li>
                <Link to="/" className="hover:text-white">
                  Returns
                </Link>
              </li>
              <li>
                <Link to="/" className="hover:text-white">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/" className="hover:text-white">
                  Careers
                </Link>
              </li>
              <li>
                <Link to="/" className="hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/" className="hover:text-white">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>&copy; 2026 TechStore. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
