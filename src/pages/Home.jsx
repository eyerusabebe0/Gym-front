// pages/Home.js
import { Link } from "react-router-dom";
import React from "react";

function Home() {
  return (
    <>
      <section className='min-h-screen bg-[url("https://images.pexels.com/photos/841130/pexels-photo-841130.jpeg?auto=compress&cs=tinysrgb&w=1600")] bg-cover bg-center bg-no-repeat'>
        <div className="min-h-screen bg-black/70 flex flex-col justify-center items-center px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-100 py-6 leading-tight">
              TRANSFORM YOUR<br/> 
              <span className="text-yellow-400 drop-shadow-[0_0_15px_#facc15]">BODY</span>
            </h1>

            <p className="font-light text-gray-200 text-lg sm:text-xl md:text-2xl mb-10 max-w-2xl mx-auto">
              Unleash your potential with expert training and state-of-the-art facilities
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/pricing" className="bg-yellow-400 text-black font-bold px-8 py-3 rounded-full hover:bg-yellow-500 transition transform hover:scale-105 shadow-lg">
                Get Started
              </Link>
              <Link to="/programs" className="bg-transparent border-2 border-yellow-400 text-yellow-400 font-bold px-8 py-3 rounded-full hover:bg-yellow-400 hover:text-black transition transform hover:scale-105">
                View Programs
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;