import React from 'react';
import './SimulationArea.css';

const SimulationArea = ({ 
  ballPosition, 
  onMouseDown, 
  onMouseMove, 
  onMouseUp, 
  isDragging,
  groundLevel 
}) => {
  return (
    <div 
      className="simulation-area"
      onMouseDown={onMouseDown}
      onMouseMove={onMouseMove}
      onMouseUp={onMouseUp}
      onMouseLeave={onMouseUp}
    >
      <div className="height-markers">
        {[0, 1, 2, 3].map(h => (
          <div 
            key={h} 
            className="height-marker"
            style={{ bottom: `${h * 100}px` }}
          >
            <span>{h}m</span>
            <div className="marker-line"></div>
          </div>
        ))}
      </div>
      
      <div 
        className={`ball ${isDragging ? 'dragging' : ''}`}
        style={{
          left: `${ballPosition.x}px`,
          top: `${ballPosition.y}px`,
          cursor: isDragging ? 'grabbing' : 'grab'
        }}
      >
        <div className="ball-inner"></div>
      </div>
      
      <div className="ground" style={{ top: `${groundLevel}px` }}>
        <div className="ground-pattern"></div>
      </div>
      
      <div className="height-indicator" style={{ top: `${ballPosition.y}px` }}>
        Height: {((groundLevel - ballPosition.y) / 100).toFixed(2)}m
      </div>
    </div>
  );
};

export default SimulationArea;