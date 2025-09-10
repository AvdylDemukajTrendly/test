import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, MapPin, Phone, Mail } from 'lucide-react';
export const Footer = () => {
  return <footer className="bg-[#1c1814] text-[#e3d3ba]">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo and Description */}
          <div>
            <h2 className="text-3xl font-cormorant mb-4 tracking-wider">
              KROG
            </h2>
            <p className="text-[#a09283] mb-4">
              A cozy lounge in Pristina offering fresh, mood-inspired dishes in
              a sophisticated atmosphere.
            </p>
            <div className="flex space-x-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-[#a09283] hover:text-[#c87145] transition-colors">
                <Facebook size={20} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-[#a09283] hover:text-[#c87145] transition-colors">
                <Instagram size={20} />
              </a>
            </div>
          </div>
          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-cormorant mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-[#a09283] hover:text-[#c87145] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/#about" className="text-[#a09283] hover:text-[#c87145] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/menu" className="text-[#a09283] hover:text-[#c87145] transition-colors">
                  Menu
                </Link>
              </li>
              <li>
                <Link to="/#contact" className="text-[#a09283] hover:text-[#c87145] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-cormorant mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin size={20} className="shrink-0 mt-1 text-[#c87145]" />
                <span>Rr. Jakov Xoxa, Pristina, Kosovo</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={20} className="text-[#c87145]" />
                <span>+383 44 123 456</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={20} className="text-[#c87145]" />
                <span>info@krog-lounge.com</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-[#2c2520] mt-8 pt-8 text-center text-[#a09283]">
          <p>
            &copy; {new Date().getFullYear()} Krog Restaurant Lounge. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>;
};