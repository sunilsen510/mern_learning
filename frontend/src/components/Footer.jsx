import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10">
      <div className="container mx-auto px-6 md:px-12">
        {/* Grid layout */}
        <div className=" main-footer grid grid-cols-1 md:grid-cols-4 pb-8 gap-10 border-b border-gray-700">

          {/* Brand / Logo Section */}
          <div className="footer-first">
            <h2 className="text-4xl font-bold text-white mb-6">Learning Technical</h2>
            <p className="text-sm  text-gray-400">
              We provide top-notch IT solutions to help your business grow in
              the digital era. Let’s build something amazing together.
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-second fhead">
            <h3 className="text-2xl font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="/" className="hover:text-white transition">Home</a></li>
              <li><a href="/about" className="hover:text-white transition">About</a></li>
              <li><a href="/services" className="hover:text-white transition">Services</a></li>
              <li><a href="/contact" className="hover:text-white transition">Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div className="footer-third fhead">
            <h3 className="text-2xl font-semibold text-white mb-4">Our Services</h3>
            <ul className="space-y-2 text-gray-400">
              <li>Web Development</li>
              <li>App Development</li>
              <li>Cloud Solutions</li>
              <li>UI/UX Design</li>
            </ul>
          </div>

          </div>
        </div>

        {/* Copyright */}
        <div className="text-center  text-gray-500 text-4xl mt-4">
          © {new Date().getFullYear()} Learning Technical. All rights reserved.
        </div>

    </footer>
  );
};

export default Footer;

