import React from 'react';
import './WeatherTower.css';

export default function WeatherTower() {
  return (
    <div className="weather-tower">
      <div className="weather-header">
        <span className="weather-label">WEATHER TOWER - STUDENT STARTER</span>
        <span className="weather-status clear">TODO</span>
      </div>

      <button className="simulate-btn" disabled>
        SIMULATE STORM (TODO)
      </button>

      <div className="weather-icon">TODO</div>

      <div className="weather-gauges">
        <div className="gauge">
          <div className="gauge-label">Expected flow</div>
          <div className="gauge-value">1) on hacker:command</div>
          <div className="gauge-value">2) compute weather state</div>
          <div className="gauge-value">3) emit weather:change</div>
        </div>
      </div>
    </div>
  );
}