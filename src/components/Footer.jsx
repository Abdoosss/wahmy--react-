import React from "react";
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin, Clock } from "lucide-react";
import logo from "../assets/Screenshot 2025-09-15 123543.png";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-neutral-900 text-white">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center">
              <img
                src={logo}
                alt="Wahmy logo"
                className="h-12 w-auto object-contain"
                loading="lazy"
              />
            </div>
            <p className="text-neutral-300 text-sm leading-relaxed">
              Indulge in the finest ice cream experience with Wahmy. We craft premium frozen treats 
              using the finest ingredients to bring you moments of pure delight.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-neutral-400 hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="text-neutral-400 hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="text-neutral-400 hover:text-white transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#home" className="text-neutral-300 hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#menu" className="text-neutral-300 hover:text-white transition-colors">
                  Menu
                </a>
              </li>
              <li>
                <a href="#about" className="text-neutral-300 hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#contact" className="text-neutral-300 hover:text-white transition-colors">
                  Contact
                </a>
              </li>
              <li>
                <a href="#signup" className="text-neutral-300 hover:text-white transition-colors">
                  Sign Up
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Contact Info</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start space-x-3">
                <MapPin size={16} className="text-red-500 mt-0.5 flex-shrink-0" />
                <span className="text-neutral-300">
                  123 Ice Cream Street<br />
                  Cairo, Egypt 12345
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={16} className="text-red-500 flex-shrink-0" />
                <span className="text-neutral-300">+20 123 456 7890</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={16} className="text-red-500 flex-shrink-0" />
                <span className="text-neutral-300">info@wahmy.com</span>
              </div>
            </div>
          </div>

          {/* Opening Hours */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Opening Hours</h3>
            <div className="space-y-2 text-sm">
              <div className="flex items-center space-x-3">
                <Clock size={16} className="text-red-500 flex-shrink-0" />
                <div className="text-neutral-300">
                  <div>Mon - Thu: 10:00 AM - 10:00 PM</div>
                  <div>Fri - Sat: 10:00 AM - 11:00 PM</div>
                  <div>Sunday: 12:00 PM - 9:00 PM</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t border-neutral-800">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-neutral-400 text-sm">
              © {currentYear} Wahmy. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-neutral-400 hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-neutral-400 hover:text-white transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-neutral-400 hover:text-white transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
