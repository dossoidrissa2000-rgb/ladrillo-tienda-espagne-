/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";

export default function Hero() {
  return (
    <section id="hero" className="relative bg-gray-50 overflow-hidden">
      <div className="container-custom flex flex-col md:flex-row items-center py-16 md:py-24 gap-12">
        <div id="hero-content" className="w-full md:w-1/2 z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 id="hero-title" className="text-5xl md:text-7xl font-extrabold text-gray-900 leading-tight font-display mb-6">
              <span className="text-primary">LADRIO</span> <br />
              Solidez que construye futuro
            </h1>
            <p id="hero-description" className="text-lg text-gray-600 mb-8 max-w-lg leading-relaxed">
              Ladrillos de calidad para todo tipo de construcciones. Resistentes, duraderos y elaborados con los mejores materiales para garantizar la integridad de tus obras.
            </p>
            <button
              id="hero-cta"
              className="bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-md flex items-center gap-3 text-lg font-bold transition-all duration-300 shadow-xl hover:shadow-2xl active:scale-95"
            >
              Conoce nuestros productos
              <ArrowRight size={20} />
            </button>
          </motion.div>
        </div>

        <div id="hero-image-wrapper" className="w-full md:w-1/2 relative min-h-[400px]">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="absolute inset-0 z-0 bg-gray-200 rounded-3xl overflow-hidden shadow-2xl"
          >
            <img
              src="https://images.unsplash.com/photo-1590069230002-70cc838cd57f?q=80&w=2000&auto=format&fit=crop"
              alt="Professional high-quality bricks"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/40 to-transparent"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl hidden lg:block border border-gray-100"
          >
            <div className="flex items-center gap-4">
              <div className="bg-orange-100 p-3 rounded-full">
                <span className="text-primary font-bold text-xl">+15</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-gray-900">Años de experiencia</span>
                <span className="text-sm text-gray-500">Liderando el mercado</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute top-0 right-0 -mr-24 -mt-24 w-96 h-96 bg-orange-100 rounded-full blur-3xl opacity-30 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -ml-24 -mb-24 w-96 h-96 bg-gray-200 rounded-full blur-3xl opacity-30 pointer-events-none"></div>
    </section>
  );
}
