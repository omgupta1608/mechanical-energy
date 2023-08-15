import React from 'react';
import './EnergyMeters.css';

const EnergyMeters = ({ potentialEnergy, kineticEnergy, totalEnergy }) => {

  return (
    <div className="energy-meters">
      <h2>Energy Meters</h2>

      <div className="meter-container">
        <div className="meter-label">
          <span>Potential Energy (PE)</span>
          <span className="energy-value">{potentialEnergy.toFixed(2)} J</span>
        </div>
      </div>

      <div className="meter-container">
        <div className="meter-label">
          <span>Kinetic Energy (KE)</span>
          <span className="energy-value">{kineticEnergy.toFixed(2)} J</span>
        </div>
      </div>

      <div className="meter-container total-meter">
        <div className="meter-label">
          <span>Total Energy</span>
          <span className="energy-value">{totalEnergy.toFixed(2)} J</span>
        </div>
      </div>

      <div className="energy-formulas">
        <div className="formula">
          <strong>PE = mgh</strong>
          <span>m = 1 kg, g = 9.8 m/s²</span>
        </div>
        <div className="formula">
          <strong>KE = ½mv²</strong>
          <span>m = 1 kg</span>
        </div>
        <div className="formula">
          <strong>Total = PE + KE</strong>
          <span>(Conservation of Energy)</span>
        </div>
      </div>
    </div>
  );
};

export default EnergyMeters;
