// src/App.js
import React, { useState } from 'react';
import CustomToggle from './components/CustomToggle/CustomToggle';
import './App.css';

function App() {
  const [toggleStates, setToggleStates] = useState({
    red: false,
    blue: false,
    green: false
  });

  const handleToggle = (color, newState) => {
    setToggleStates(prev => ({
      ...prev,
      [color]: newState
    }));
  };

  return (
    <div className="App">
      <h1>Кастомный переключатель</h1>
      
      <div className="toggles-container">
        {/* Красный переключатель - серый когда выключен */}
        <div className="toggle-item">
          <CustomToggle 
            label="Красный режим"
            uncheckedBg="#e0e0e0"        // серый когда выключен
            checkedBg="#f44336"           // красный когда включен
            uncheckedKnob="#9e9e9e"       // темно-серый кружок выключен
            checkedKnob="#ffffff"          // белый кружок включен
            transitionTime={400}
            initialState={toggleStates.red}
            onToggle={(state) => handleToggle('red', state)}
          />
        </div>

        {/* Синий переключатель - серый когда выключен */}
        <div className="toggle-item">
          <CustomToggle 
            label="Синий режим"
            uncheckedBg="#e0e0e0"        // серый когда выключен
            checkedBg="#2196F3"           // синий когда включен
            uncheckedKnob="#9e9e9e"       // темно-серый кружок выключен
            checkedKnob="#ffffff"          // белый кружок включен
            transitionTime={400}
            initialState={toggleStates.blue}
            onToggle={(state) => handleToggle('blue', state)}
          />
        </div>

        {/* Зеленый переключатель - серый когда выключен */}
        <div className="toggle-item">
          <CustomToggle 
            label="Зеленый режим"
            uncheckedBg="#e0e0e0"        // серый когда выключен
            checkedBg="#4CAF50"           // зеленый когда включен
            uncheckedKnob="#9e9e9e"       // темно-серый кружок выключен
            checkedKnob="#ffffff"          // белый кружок включен
            transitionTime={400}
            initialState={toggleStates.green}
            onToggle={(state) => handleToggle('green', state)}
          />
        </div>
      </div>

      {/* Панель состояния */}
      <div className="status-panel">
        <h3>Текущее состояние:</h3>
        <p>Красный: {toggleStates.red ? '🔴 Включен' : '⚪ Выключен'}</p>
        <p>Синий: {toggleStates.blue ? '🔵 Включен' : '⚪ Выключен'}</p>
        <p>Зеленый: {toggleStates.green ? '🟢 Включен' : '⚪ Выключен'}</p>
      </div>
    </div>
  );
}

export default App;