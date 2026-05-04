/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Products from "./components/Products";
import FooterCTA from "./components/FooterCTA";

export default function App() {
  return (
    <div id="app-root" className="min-h-screen flex flex-col">
      <Navbar />
      <main id="main-content" className="flex-grow">
        <Hero />
        <Features />
        <Products />
        <FooterCTA />
      </main>
      <footer id="footer" className="bg-[#121212] py-8 border-t border-white/5">
        <div className="container-custom flex flex-col md:flex-row justify-between items-center gap-4">
          <p id="copyright" className="text-gray-500 text-sm">
            © {new Date().getFullYear()} LADRIO. Todos los derechos reservados.
          </p>
          <div id="footer-extra-links" className="flex gap-6">
            <a href="#" className="text-gray-500 hover:text-white text-xs transition-colors">Términos y condiciones</a>
            <a href="#" className="text-gray-500 hover:text-white text-xs transition-colors">Política de privacidad</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
