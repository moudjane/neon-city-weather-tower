import React from 'react';
import ReactDOM from 'react-dom/client';
import WeatherTower from './components/WeatherTower';
import eventBus from './utils/eventBus';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<WeatherTower />);

window.weatherCommand = (command, level = 2) => {
  eventBus.emit('hacker:command', { command, level });
  console.log(`Envoyé : { command: '${command}', level: ${level} }`);
};
