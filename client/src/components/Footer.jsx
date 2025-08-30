import React from 'react';
import { assets, footer_data } from '../assets/assets';

const Footer = () => {
  return (
    <footer className="bg-gray-100 text-gray-600 px-6 md:px-16 lg:px-24 xl:px-32">
      {/* Main Footer Section */}
      <div className="flex flex-col md:flex-row justify-between gap-10 py-16 border-b border-gray-300">
        {/* Logo and About */}
        <div className="md:max-w-md">
          <img src={assets.clogo} className="w-36 sm:w-44" alt="Logo" />
          <p className="mt-6 text-sm leading-relaxed text-gray-500">
            Discover ideas, stories, and insights on Checkblog. Join a growing community of readers and creators, sharing knowledge across the web.
          </p>
        </div>

        {/* Footer Links */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 w-full md:w-2/3">
          {footer_data.map((section, index) => (
            <div key={index}>
              <h3 className="text-gray-900 font-semibold text-sm mb-3 uppercase tracking-wide">
                {section.title}
              </h3>
              <ul className="space-y-2 text-sm">
                {section.links.map((link, i) => (
                  <li key={i}>
                    <a
                      href="#"
                      className="hover:text-green-600 transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Copyright */}
      <div className="text-center py-6 text-sm text-gray-500">
        &copy; 2025 <span className="font-medium text-gray-700">Checkblog</span> — All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
