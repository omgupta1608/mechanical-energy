import React from 'react';
import './Controls.css';

const Controls = ({ onReset }) => {
  return (
    <div className="controls">
      <button className="reset-button" onClick={onReset}>
        Reset Simulation
      </button>
      <div className="instructions">
        <h3>Instructions:</h3>
        <ul>
          <li>Click and drag the ball upward to increase potential energy</li>
          <li>Release the ball to watch it fall and convert PE to KE</li>
          <li>Watch the energy meters and graph update in real-time</li>
          <li>Total energy remains constant (conservation of energy)</li>
          <li>This simulator ignores air resistance and energy lost as heat etc.</li>
        </ul>
      </div>
    </div>
  );
};

export default Controls;
