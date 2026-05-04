/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

const products = [
  {
    id: "product-king-kong",
    title: "Ladrillo King Kong",
    description: "Ideal para muros estructurales de alta resistencia.",
    image: "https://images.unsplash.com/photo-1516156008625-3a9d6067fab5?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "product-6-huecos",
    title: "Ladrillo 6 Huecos",
    description: "Perfecto para muros y divisiones.",
    image: "https://images.unsplash.com/photo-1628744876114-1e0e8e6abf98?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "product-4-huecos",
    title: "Ladrillo 4 Huecos",
    description: "Ligero y fácil de instalar, ideal para tabiques.",
    image: "https://images.unsplash.com/photo-1590069230002-70cc838cd57f?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "product-macizo",
    title: "Ladrillo Macizo",
    description: "Máxima resistencia y durabilidad.",
    image: "https://images.unsplash.com/photo-1621217083042-32a2656336e1?q=80&w=800&auto=format&fit=crop",
  },
];

export default function Products() {
  return (
    <section id="products" className="py-24 bg-gray-50">
      <div className="container-custom">
        <div id="products-header" className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 id="products-title" className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 font-display">
              Nuestros <span className="text-primary underline underline-offset-8 decoration-gray-200">productos</span>
            </h2>
            <p id="products-subtitle" className="text-gray-500 max-w-2xl mx-auto">
              Contamos con una amplia variedad de ladrillos para cada tipo de proyecto.
            </p>
          </motion.div>
        </div>

        <div id="products-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              id={product.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col group border border-gray-100"
            >
              <div className="relative h-48 overflow-hidden bg-gray-100 p-4">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-500"></div>
              </div>
              <div className="p-6 flex flex-col bg-white">
                <h3 className="text-xl font-bold text-gray-900 mb-2 font-display">{product.title}</h3>
                <p className="text-gray-500 text-sm mb-6 flex-grow leading-relaxed">
                  {product.description}
                </p>
                <div className="flex items-center justify-between mt-auto">
                  <a
                    href="#"
                    className="text-primary font-bold text-sm flex items-center gap-1 hover:gap-2 transition-all duration-300"
                  >
                    Ver más
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
