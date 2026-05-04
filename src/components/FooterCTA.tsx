/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { MessageCircle, HardHat } from "lucide-react";

export default function FooterCTA() {
  return (
    <section id="footer-cta" className="bg-[#1A1A1A] py-20 relative overflow-hidden">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row items-center justify-between gap-12"
        >
          <div className="flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
            <div className="bg-orange-700/20 p-6 rounded-full border border-orange-700/30">
              <HardHat className="w-16 h-16 text-primary" />
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-3 font-display">
                ¿Tienes un proyecto en mente?
              </h2>
              <p className="text-gray-400 text-lg max-w-lg">
                Cotiza con nosotros y construyamos juntos con los mejores materiales del mercado.
              </p>
            </div>
          </div>

          <button
            id="whatsapp-cta"
            className="bg-primary hover:bg-primary-dark text-white px-10 py-5 rounded-xl flex items-center gap-4 text-xl font-extrabold transition-all duration-300 shadow-2xl shadow-orange-900/40 hover:scale-105 active:scale-95 group"
          >
            <MessageCircle className="w-8 h-8 group-hover:rotate-12 transition-transform duration-300" />
            Cotiza por WhatsApp
          </button>
        </motion.div>
      </div>

      {/* Decorative patterns */}
      <div className="absolute top-0 left-0 w-64 h-64 border-l border-t border-white/5 -ml-32 -mt-32 rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-64 h-64 border-r border-b border-white/5 -mr-32 -mb-32 rounded-full"></div>
    </section>
  );
}
