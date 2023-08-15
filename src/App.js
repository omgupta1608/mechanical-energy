import React, { useState, useEffect, useRef } from 'react';
import './App.css';
import SimulationArea from './components/SimulationArea';
import EnergyMeters from './components/EnergyMeters';
import EnergyGraph from './components/EnergyGraph';
import Controls from './components/Controls';

function App() {
  const [ballPosition, setBallPosition] = useState({ x: 250, y: 400 });
  const [isDragging, setIsDragging] = useState(false);
  const [velocity, setVelocity] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [energyHistory, setEnergyHistory] = useState([]);
  const animationRef = useRef();
  const lastTimeRef = useRef();
  const velocityRef = useRef(0);

  const GRAVITY = 9.8;
  const MASS = 1;
  const GROUND_LEVEL = 400;
  const MAX_HEIGHT = 50;
  const SCALE = 50;

  const calculatePE = (y) => {
    const height = (GROUND_LEVEL - y) / SCALE;
    return Math.max(0, MASS * GRAVITY * height);
  };

  const calculateKE = (v) => {
    return 0.5 * MASS * v * v;
  };

  const currentPE = calculatePE(ballPosition.y);
  const currentKE = calculateKE(velocity);
  const totalEnergy = currentPE + currentKE;

  useEffect(() => {
    const newDataPoint = {
      time: Date.now(),
      PE: currentPE,
      KE: currentKE,
      Total: totalEnergy
    };

    setEnergyHistory(prev => {
      const updated = [...prev, newDataPoint];
      if (updated.length > 50) {
        return updated.slice(-50);
      }
      return updated;
    });
  }, [currentPE, currentKE, totalEnergy]);

  const animate = (timestamp) => {
    if (!lastTimeRef.current) {
      lastTimeRef.current = timestamp;
    }

    const deltaTime = (timestamp - lastTimeRef.current) / 1000;
    lastTimeRef.current = timestamp;

    setBallPosition(prevPos => {
      if (prevPos.y >= GROUND_LEVEL) {
        velocityRef.current = 0;
        setVelocity(0);
        setIsAnimating(false);
        return { ...prevPos, y: GROUND_LEVEL };
      }

      const acceleration = GRAVITY * 2;
      const newVelocity = velocityRef.current + acceleration * deltaTime;
      velocityRef.current = newVelocity;
      setVelocity(newVelocity);

      const newY = prevPos.y + newVelocity * SCALE * deltaTime;

      if (newY >= GROUND_LEVEL) {
        velocityRef.current = 0;
        setVelocity(0);
        setIsAnimating(false);
        return { ...prevPos, y: GROUND_LEVEL };
      }

      return { ...prevPos, y: newY };
    });

    animationRef.current = requestAnimationFrame(animate);
  };

  const handleMouseDown = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const ballRadius = 25;
    const distance = Math.sqrt(
      Math.pow(x - ballPosition.x, 2) +
      Math.pow(y - ballPosition.y, 2)
    );

    if (distance <= ballRadius) {
      setIsDragging(true);
      setIsAnimating(false);
      setVelocity(0);
      velocityRef.current = 0;
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    }
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = Math.min(GROUND_LEVEL, Math.max(MAX_HEIGHT, e.clientY - rect.top));

    setBallPosition({ x, y });
  };

  const handleMouseUp = () => {
    if (isDragging) {
      setIsDragging(false);
      if (ballPosition.y < GROUND_LEVEL) {
        setIsAnimating(true);
        velocityRef.current = 0;
        lastTimeRef.current = null;
        animationRef.current = requestAnimationFrame(animate);
      }
    }
  };

  const handleReset = () => {
    setBallPosition({ x: 250, y: 400 });
    setVelocity(0);
    velocityRef.current = 0;
    setIsAnimating(false);
    setIsDragging(false);
    setEnergyHistory([]);
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
  };

  useEffect(() => {
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1>Mechanical Energy Demonstration</h1>
        <p>A simple simulator for a not-so-simple concept </p>
      </header>

      <div className="main-content">
        <div className="left-panel">
          <SimulationArea
            ballPosition={ballPosition}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            isDragging={isDragging}
            groundLevel={GROUND_LEVEL}
          />
          <Controls onReset={handleReset} />
        </div>

        <div className="right-panel">
          <EnergyMeters
            potentialEnergy={currentPE}
            kineticEnergy={currentKE}
            totalEnergy={totalEnergy}
            maxEnergy={Math.max(MASS * GRAVITY * (GROUND_LEVEL - MAX_HEIGHT) / SCALE, totalEnergy)}
          />
          <EnergyGraph data={energyHistory} />
        </div>
      </div>
    </div>
  );
}

export default App;
