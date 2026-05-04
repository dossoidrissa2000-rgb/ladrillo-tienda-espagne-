/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PhoneCall } from "lucide-react";
import Logo from "./Logo";

export default function Navbar() {
  const menuItems = ["Inicio", "Nosotros", "Productos", "Ventajas", "Proyectos", "Contacto"];

  return (
    <nav id="navbar" className="bg-white sticky top-0 z-50 border-b border-gray-100 shadow-sm">
      <div className="container-custom h-20 flex items-center justify-between">
        <Logo />

        <div id="nav-links" className="hidden md:flex items-center gap-8">
          {menuItems.map((item) => (
            <a
              key={item}
              href="#"
              id={`nav-link-${item.toLowerCase()}`}
              className={`text-sm font-semibold transition-colors duration-200 ${
                item === "Inicio" ? "text-primary border-b-2 border-primary pb-1" : "text-gray-600 hover:text-primary"
              }`}
            >
              {item}
            </a>
          ))}
        </div>

        <button
          id="nav-cta"
          className="bg-primary hover:bg-primary-dark text-white px-5 py-2.5 rounded-md flex items-center gap-2 text-sm font-bold transition-all duration-300 shadow-md hover:shadow-lg active:scale-95"
        >
          <PhoneCall size={16} />
          Cotiza ahora
        </button>
      </div>
    </nav>
  );
}
