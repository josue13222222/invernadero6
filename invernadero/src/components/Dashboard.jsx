import React, { useEffect, useState } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function Dashboard() {
  const [humedadData, setHumedadData] = useState([]);
  const [tempData, setTempData] = useState([]);
  const [promedioHumedad, setPromedioHumedad] = useState(null);
  const [promedioTemp, setPromedioTemp] = useState(null);

  useEffect(() => {
    // Obtener datos históricos
    fetch('/api/humedad')
      .then(res => res.json())
      .then(data => setHumedadData(data));

    fetch('/api/temperatura')
      .then(res => res.json())
      .then(data => setTempData(data));

    // Obtener promedios
    fetch('/api/humedad/promedio-dia')
      .then(res => res.json())
      .then(data => setPromedioHumedad(data.promedio));

    fetch('/api/temperatura/promedio-dia')
      .then(res => res.json())
      .then(data => setPromedioTemp(data.promedio));
  }, []);

  return (
    <div className="p-4 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-center mb-4">Dashboard Invernadero</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-4 rounded shadow">
          <h2 className="font-semibold mb-2">🌿 Humedad (Promedio hoy: {promedioHumedad ?? 'Cargando...'}%)</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={humedadData}>
              <XAxis dataKey="fecha" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="valor" stroke="#3b82f6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h2 className="font-semibold mb-2">🌡️ Temperatura (Promedio hoy: {promedioTemp ?? 'Cargando...'}°C)</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={tempData}>
              <XAxis dataKey="fecha" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="valor" stroke="#ef4444" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
