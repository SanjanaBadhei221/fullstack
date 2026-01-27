import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-600 dark:text-white">

  <div className="w-full bg-[#000000] relative text-white">
  {/* Gradient Diagonal Lines Pattern */}
  <div className="absolute inset-0 z-0 pointer-events-none"
    
  />
  {/* Your Content/Components */}
    {/* Hero Section */}
      <section className="bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-[#33425b37] via-[#34424199] to-[#0e332g] text-white">
        <div className="max-w-7xl mx-auto px-6 py-24 text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6">
            Build Modern Web Apps Faster
          </h2>
          <p className="text-lg md:text-xl mb-8 text-indigo-100">
            React + Tailwind CSS helps you build beautiful UIs quickly.
          </p>
          <div className="flex justify-center gap-4">
            <button className="px-8 py-3 bg-white text-indigo-600 font-semibold rounded-lg hover:bg-indigo-100">
             <Link to="/dashboard">Get Started</Link>
            </button>
            <button className="px-8 py-3 border border-white text-white font-semibold rounded-lg hover:bg-white hover:text-indigo-600">
              Learn More
            </button>
          </div>
        </div>
      </section>
</div>

    
      

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 ">
        <h3 className="text-3xl font-bold text-center mb-12">Why Choose Us?</h3>
        <div className="grid gap-8 md:grid-cols-3">
          <div className="bg-gradient-to-tl from-[#f6fbf4] via-[#312809] to-[#5fd069] p-8 rounded-2xl shadow hover:shadow-lg transition">
            <h4 className="text-xl font-semibold mb-3">Fast Development</h4>
            <p className="text-gray-100">
              Utility-first CSS speeds up development.
            </p>
          </div>
          <div className="bg-gradient-to-bl from-[#f7f5b2] via-[#212e40] to-[#16223f] p-8 rounded-2xl shadow hover:shadow-lg transition">
            <h4 className="text-xl font-semibold mb-3">Responsive Design</h4>
            <p className="text-gray-100">Optimized for all screen sizes.</p>
          </div>
          <div className="bg-[radial-gradient(ellipse_at_left,_var(--tw-gradient-stops))] from-[#082230] via-[#41c9e2] to-[#0b2f2d] p-8 rounded-2xl shadow hover:shadow-lg transition">
            <h4 className="text-xl font-semibold mb-3">Clean UI</h4>
            <p className="text-gray-100">
              Minimal, professional, and modern look.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300">
        <div className="max-w-7xl mx-auto px-6 py-10 text-center">
          <p>© 2026 MyApp. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;