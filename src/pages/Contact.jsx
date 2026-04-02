// pages/Contact.js
import React from "react";

function Contact() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center bg-black py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">GET IN <span className="text-yellow-400">TOUCH</span></h2>
          <p className="text-gray-300 text-lg">We'd love to hear from you. Reach out anytime!</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-yellow-400/5 py-8 px-4 border border-yellow-400 rounded-lg hover:border-4 transition-all duration-300 transform hover:scale-105 text-center">
            <div className="text-yellow-400 text-4xl mb-4">📍</div>
            <h3 className="text-2xl font-extrabold mb-4 text-yellow-400">Location</h3>
            <p className="text-gray-300">
              123 Fitness Street
              <br />
              Addis Ababa, Yeka SubCity
            </p>
          </div>
          <div className="bg-yellow-400/5 py-8 px-4 border border-yellow-400 rounded-lg hover:border-4 transition-all duration-300 transform hover:scale-105 text-center">
            <div className="text-yellow-400 text-4xl mb-4">📞</div>
            <h3 className="text-2xl font-extrabold mb-4 text-yellow-400">Phone</h3>
            <a href="tel:+251994430049" className="text-gray-300">+2519-94430049</a>
          </div>
          <div className="bg-yellow-400/5 py-8 px-4 border border-yellow-400 rounded-lg hover:border-4 transition-all duration-300 transform hover:scale-105 text-center">
            <div className="text-yellow-400 text-4xl mb-4">✉️</div>
            <h3 className="text-2xl font-extrabold mb-4 text-yellow-400">Email</h3>
            <a href="mailto:info@jefit.com" className="text-gray-300">info@jefit.com</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;