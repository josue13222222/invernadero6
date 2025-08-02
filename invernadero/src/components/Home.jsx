// src/components/Home.jsx
import React from "react";
import Navbar from "./Navbar";
import Dashboard from "./Dashboard";

export default function Home() {
  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />
      <Dashboard />
    </div>
  );
}
