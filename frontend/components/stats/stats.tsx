"use client";

import { motion } from "framer-motion";

const stats = [
  {
    title: "28",
    subtitle: "States Covered",
  },
  {
    title: "500+",
    subtitle: "Tourist Destinations",
  },
  {
    title: "4",
    subtitle: "Transport Modes",
  },
  {
    title: "24/7",
    subtitle: "AI Travel Assistant",
  },
];

export default function Stats() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-8">

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {stats.map((item, index) => (
            <div
              key={index}
              className="rounded-3xl bg-orange-50 shadow-lg p-8 text-center hover:scale-105 transition"
            >
              <h2 className="text-5xl font-bold text-orange-500">
                {item.title}
              </h2>

              <p className="mt-4 text-gray-600 text-lg">
                {item.subtitle}
              </p>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
