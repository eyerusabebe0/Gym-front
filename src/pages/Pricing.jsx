// pages/Pricing.js
import { Link } from "react-router-dom";

function Pricing() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center bg-black py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            MEMBERSHIP <span className="text-yellow-400">PLANS</span>
          </h2>
          <p className="text-gray-300 text-lg">Choose the perfect plan for your fitness journey</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="border-2 border-yellow-400 rounded-xl p-8 hover:border-4 transition-all duration-300 transform hover:scale-105 bg-black/50">
            <h3 className="text-3xl font-extrabold mb-4 text-white">Basic</h3>
            <p className="text-gray-300 mb-6">
              <span className="text-yellow-400 font-extrabold text-5xl">1200 birr</span>/month
            </p>
            <ul className="space-y-3 mb-8">
              <li className="text-gray-300 flex items-center gap-2">✓ Gym access during off-peak hours</li>
              <li className="text-gray-300 flex items-center gap-2">✓ Locker room access</li>
              <li className="text-gray-300 flex items-center gap-2">✓ Free fitness assessment</li>
            </ul>
            <Link to="/get-started?plan=basic" className="block text-center bg-yellow-400 text-black font-bold py-3 px-6 rounded-lg hover:bg-yellow-500 transition">
              Choose Plan
            </Link>
          </div>

          <div className="border-2 border-yellow-400 rounded-xl p-8 hover:border-4 transition-all duration-300 transform hover:scale-105 bg-black/50 relative overflow-hidden">
            <div className="absolute top-4 right-4 bg-yellow-400 text-black px-3 py-1 rounded-full text-sm font-bold">POPULAR</div>
            <h3 className="text-3xl font-extrabold mb-4 text-white">Premium</h3>
            <p className="text-gray-300 mb-6">
              <span className="text-yellow-400 font-extrabold text-5xl">2500 birr</span>/month
            </p>
            <ul className="space-y-3 mb-8">
              <li className="text-gray-300 flex items-center gap-2">✓ 24/7 gym access</li>
              <li className="text-gray-300 flex items-center gap-2">✓ All group classes included</li>
              <li className="text-gray-300 flex items-center gap-2">✓ 2 personal training sessions</li>
            </ul>
            <Link to="/get-started?plan=premium" className="block text-center bg-yellow-400 text-black font-bold py-3 px-6 rounded-lg hover:bg-yellow-500 transition">
              Choose Plan
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Pricing;