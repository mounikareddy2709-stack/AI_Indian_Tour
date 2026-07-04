"use client";

import { motion } from "framer-motion";
import Globe from "../globe/Globe";

export default function hero() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-green-50 flex items-center">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center px-8">

        {/* Left Section */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-6xl font-extrabold leading-tight text-gray-900">
            Explore India <br />
            Like Never Before
          </h1>

          <p className="mt-6 text-xl text-gray-600">
            AI-Powered Smart Tourism Platform for India.
          </p>

          <div className="mt-8 space-y-3 text-lg text-gray-700">
            <p>🚌 Compare Bus, Train, Flight & Car</p>
            <p>🤖 AI Trip Planner</p>
            <p>💰 Budget Estimator</p>
            <p>📍 Distance & Route Finder</p>
          </div>

          <div className="mt-10 flex gap-5">
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-xl font-semibold">
              Start Exploring
            </button>

            <button className="border border-orange-500 text-orange-500 px-8 py-4 rounded-xl hover:bg-orange-500 hover:text-white">
              Learn More
            </button>
          </div>
        </motion.div>

        {/* Right Section */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >
          <div className="w-[450px] h-[450px] bg-blue-300 rounded-full flex items-center justify-center">
  Globe Test
</div>
        </motion.div>

      </div>
    </section>
  );
}
