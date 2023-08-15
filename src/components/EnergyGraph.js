import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import './EnergyGraph.css';

const EnergyGraph = ({ data }) => {
  const displayData = data.map((point, index) => ({
    ...point,
    index: index,
    PE: parseFloat(point.PE.toFixed(2)),
    KE: parseFloat(point.KE.toFixed(2)),
    Total: parseFloat(point.Total.toFixed(2))
  }));
  
  return (
    <div className="energy-graph">
      <h2>Energy Over Time</h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart 
          data={displayData}
          margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis 
            dataKey="index" 
            label={{ value: 'Time', position: 'insideBottomRight', offset: -10 }}
            stroke="#666"
          />
          <YAxis 
            label={{ value: 'Energy (J)', angle: -90, position: 'insideLeft' }}
            stroke="#666"
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'rgba(255, 255, 255, 0.95)',
              border: '1px solid #ccc',
              borderRadius: '8px'
            }}
            formatter={(value) => `${value} J`}
          />
          <Legend 
            wrapperStyle={{ paddingTop: '20px' }}
            iconType="line"
          />
          <Line 
            type="monotone" 
            dataKey="PE" 
            stroke="#764ba2" 
            strokeWidth={2}
            name="Potential Energy"
            dot={false}
            activeDot={{ r: 6 }}
          />
          <Line 
            type="monotone" 
            dataKey="KE" 
            stroke="#f5576c" 
            strokeWidth={2}
            name="Kinetic Energy"
            dot={false}
            activeDot={{ r: 6 }}
          />
          <Line 
            type="monotone" 
            dataKey="Total" 
            stroke="#00f2fe" 
            strokeWidth={2}
            name="Total Energy"
            dot={false}
            activeDot={{ r: 6 }}
            strokeDasharray="5 5"
          />
        </LineChart>
      </ResponsiveContainer>
      {data.length === 0 && (
        <div className="no-data">
          Drag and release the ball to see energy changes over time
        </div>
      )}
    </div>
  );
};

export default EnergyGraph;