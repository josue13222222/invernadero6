// src/components/Navbar.jsx
import React from "react";

export default function Navbar() {
  return (
    <nav className="bg-green-600 text-white p-4 flex justify-between">
      <div className="font-bold">🌿 Invernadero Dashboard</div>
      <div className="space-x-4">
        <a href="#" className="hover:underline">Inicio</a>
        <a href="#" className="hover:underline">Reportes</a>
        <a href="#" className="hover:underline">Configuración</a>
      </div>
    </nav>
  );
}
