// src/components/CustomToggle/CustomToggle.jsx
import React, { useState } from 'react';
import styles from './CustomToggle.module.css';

const CustomToggle = ({
  uncheckedBg = '#e0e0e0',        // серый когда выключен (по умолчанию)
  checkedBg = '#4CAF50',           // зеленый когда включен
  uncheckedKnob = '#ffffff',       // белый кружок выключен
  checkedKnob = '#ffffff',         // белый кружок включен
  transitionTime = 300,
  label = '',
  initialState = false,
  onToggle = null,
  disabled = false,
  size = 'medium'
}) => {
  const [isChecked, setIsChecked] = useState(initialState);

  const handleToggle = () => {
    if (disabled) return;
    
    const newState = !isChecked;
    setIsChecked(newState);
    
    if (onToggle) {
      onToggle(newState);
    }
  };

  // Определяем размеры
  const getSizeDimensions = () => {
    switch(size) {
      case 'small':
        return { width: 50, height: 28, knobSize: 22 };
      case 'large':
        return { width: 90, height: 48, knobSize: 42 };
      default:
        return { width: 70, height: 34, knobSize: 28 };
    }
  };

  const dimensions = getSizeDimensions();

  // Стили для контейнера переключателя
  const toggleContainerStyle = {
    width: dimensions.width,
    height: dimensions.height,
    position: 'relative',
    display: 'inline-block',
    cursor: disabled ? 'not-allowed' : 'pointer'
  };

  // Стили для фона (трека)
  const trackStyle = {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: isChecked ? checkedBg : uncheckedBg,
    borderRadius: dimensions.height,
    transition: `background-color ${transitionTime}ms ease`,
    opacity: disabled ? 0.5 : 1
  };

  // Стили для кружочка (knob)
  const knobStyle = {
    position: 'absolute',
    height: dimensions.knobSize,
    width: dimensions.knobSize,
    left: isChecked ? dimensions.width - dimensions.knobSize - 3 : 3,
    top: '50%',
    transform: 'translateY(-50%)',
    backgroundColor: isChecked ? checkedKnob : uncheckedKnob,
    borderRadius: '50%',
    transition: `left ${transitionTime}ms ease, background-color ${transitionTime}ms ease`,
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.2)'
  };

  return (
    <div className={styles.toggleContainer}>
      <div 
        style={toggleContainerStyle}
        onClick={handleToggle}
        className={styles.toggleWrapper}
      >
        <div style={trackStyle} />
        <div style={knobStyle} />
      </div>
      {label && (
        <span 
          className={styles.label}
          style={{ 
            marginLeft: '10px',
            opacity: disabled ? 0.5 : 1,
            cursor: disabled ? 'not-allowed' : 'pointer'
          }}
          onClick={handleToggle}
        >
          {label}
        </span>
      )}
    </div>
  );
};

export default CustomToggle;