/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Shield, Leaf, Award, Truck } from "lucide-react";
import { motion } from "motion/react";

const features = [
  {
    id: "feature-resistencia",
    icon: Shield,
    title: "Alta resistencia",
    description: "Ladrillos diseñados para soportar estructuras firmes y seguras.",
  },
  {
    id: "feature-ecologicos",
    icon: Leaf,
    title: "Ecológicos",
    description: "Procesos responsables con el medio ambiente.",
  },
  {
    id: "feature-calidad",
    icon: Award,
    title: "Calidad garantizada",
    description: "Cumplimos con los más altos estándares de calidad.",
  },
  {
    id: "feature-entrega",
    icon: Truck,
    title: "Entrega oportuna",
    description: "Comprometidos con tiempos de entrega rápidos y confiables.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 border-y border-gray-100">
      <div className="container-custom grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
        {features.map((feature, index) => (
          <motion.div
            key={feature.id}
            id={feature.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="flex flex-col items-center text-center group"
          >
            <div className="bg-orange-50 p-6 rounded-2xl mb-6 transition-all duration-300 group-hover:bg-primary group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-orange-200">
              <feature.icon className="w-10 h-10 text-primary group-hover:text-white transition-colors duration-300" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3 font-display">{feature.title}</h3>
            <p className="text-gray-500 text-sm leading-relaxed max-w-[220px]">
              {feature.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
