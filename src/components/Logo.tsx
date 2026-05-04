/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrickWall } from "lucide-react";

export default function Logo() {
  return (
    <div id="logo-container" className="flex items-center gap-2 group cursor-pointer">
      <div id="logo-icon-wrapper" className="bg-primary p-1.5 rounded-sm transition-transform duration-300 group-hover:scale-110">
        <BrickWall id="logo-icon" className="w-6 h-6 text-white" />
      </div>
      <div id="logo-text-wrapper" className="flex flex-col leading-tight">
        <span id="logo-brand" className="text-2xl font-extrabold tracking-tighter text-gray-900">LADRIO</span>
        <span id="logo-slogan" className="text-[10px] font-medium text-gray-500 uppercase tracking-widest leading-none">Calidad que construye</span>
      </div>
    </div>
  );
}
