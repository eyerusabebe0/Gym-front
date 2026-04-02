// pages/About.js
import React from 'react';

function About() {
  const features = [
    {
      title: "🔥 MODERN EQUIPMENT",
      description: "State-of-the-art machines & free weights that make every rep count",
      icon: "💪"
    },
    {
      title: "🎯 EXPERT TRAINERS",
      description: "Your personal cheerleaders & guides to crush those fitness goals",
      icon: "🏆"
    },
    {
      title: "⏰ 24/7 ACCESS",
      description: "Train whenever inspiration strikes - we never close!",
      icon: "🌙"
    }
  ];

  return (
    <section className='min-h-screen bg-black py-20 px-4'>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-block mb-4">
              <span className="bg-yellow-400/20 text-yellow-400 px-4 py-1 rounded-full text-sm font-semibold">WHY US?</span>
            </div>
            <h2 className="font-black text-white text-4xl sm:text-5xl md:text-6xl mb-6 leading-tight">
              MORE THAN JUST<br /> 
              <span className="text-yellow-400 bg-gradient-to-r from-yellow-400/20 to-transparent px-2 inline-block">JEFIT</span>
            </h2>
            <p className="text-gray-300 text-lg mb-10 leading-relaxed border-l-4 border-yellow-400 pl-4">
              We're a tribe of fitness fanatics who eat, sleep, and breathe transformations. 
              No judgment, no intimidation — just pure passion and results.
            </p>
            
            <div className="space-y-6">
              {features.map((feature, idx) => (
                <div key={idx} className="group hover:translate-x-3 transform transition-all duration-300 cursor-pointer">
                  <div className="flex items-start gap-4">
                    <div className="text-3xl">{feature.icon}</div>
                    <div>
                      <h3 className="text-white font-bold text-xl group-hover:text-yellow-400 transition-colors">
                        {feature.title}
                      </h3>
                      <p className="text-gray-400 mt-1">{feature.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Stats Section */}
            <div className="grid grid-cols-3 gap-4 mt-12 pt-8 border-t border-yellow-400/20">
              <div className="text-center">
                <div className="text-3xl font-black text-yellow-400">500+</div>
                <div className="text-gray-400 text-sm">Happy Members</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-black text-yellow-400">20+</div>
                <div className="text-gray-400 text-sm">Expert Trainers</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-black text-yellow-400">24/7</div>
                <div className="text-gray-400 text-sm">Always Open</div>
              </div>
            </div>
          </div>

          {/* Right Image with overlay effect */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-lg blur opacity-30 group-hover:opacity-50 transition duration-500"></div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/1954524/pexels-photo-1954524.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="gym interior"
                className="w-full h-auto object-cover rounded-lg shadow-2xl"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6 rounded-b-lg">
                <p className="text-yellow-400 font-bold text-center">⚡ YOUR JOURNEY STARTS HERE ⚡</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;