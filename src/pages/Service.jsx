// pages/Service.js
import React from 'react';

export default function Service() {
  const services = [
    { name: "Personal Training", img: "https://images.pexels.com/photos/841131/pexels-photo-841131.jpeg?auto=compress&cs=tinysrgb&w=600", desc: "One-on-one sessions with certified trainers to help you reach your specific fitness goals faster." },
    { name: "Group Classes", img: "https://images.pexels.com/photos/260447/pexels-photo-260447.jpeg?auto=compress&cs=tinysrgb&w=600", desc: "Join energetic group sessions including yoga, spinning, HIIT, and more. Stay motivated together!" },
    { name: "Strength Training", img: "https://images.pexels.com/photos/416249/pexels-photo-416249.jpeg?auto=compress&cs=tinysrgb&w=600", desc: "Access premium equipment and expert guidance to build muscle and increase your strength effectively." }
  ];

  return (
    <section className="bg-black min-h-screen flex flex-col justify-center items-center py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">OUR <span className="text-yellow-400">SERVICES</span></h2>
          <p className="text-gray-300 text-lg">Comprehensive fitness solutions tailored to your needs</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <div key={idx} className="border border-yellow-400 rounded-xl overflow-hidden hover:scale-105 transition-transform duration-300 bg-black/40">
              <img src={service.img} alt={service.name} className="w-full h-64 object-cover" />
              <div className="p-6">
                <h3 className="text-white font-bold text-xl mb-3 hover:text-yellow-400 transition">{service.name}</h3>
                <p className="text-gray-300 leading-relaxed">{service.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}