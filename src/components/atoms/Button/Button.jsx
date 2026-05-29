// src/components/atoms/Button/Button.jsx
import React from 'react';
import PropTypes from 'prop-types';
import MuiButton from '@mui/material/Button';
import { motion } from 'framer-motion';

const buttonStyles = {
  primary: 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-md rounded-lg text-sm font-medium normal-case px-5 py-2.5 transition-colors duration-200 border-none',
  secondary: 'bg-surface hover:bg-surface-hover text-content-primary border border-solid border-brand-muted rounded-lg text-sm font-medium normal-case px-5 py-2.5',
  tertiary: 'bg-transparent hover:bg-indigo-50/50 dark:hover:bg-indigo-950/30 text-indigo-400 rounded-lg text-sm font-medium normal-case px-5 py-2.5 border-none',
};

const MotionWrapper = motion.div;

/**
 * Componente Atómico de Botón con micro-interacciones
 * @param {Object} props
 * @param {'primary'|'secondary'|'tertiary'} [props.variant] - Variante de estilo
 * @param {React.ReactNode} props.children - Contenido interno
 * @param {function} [props.onClick] - Manejador de click
 * @param {boolean} [props.disabled] - Estado deshabilitado
 * @param {string} [props.className] - Clases adicionales
 */
export const Button = ({ variant = 'primary', children, className = '', disabled = false, onClick }) => {
  return (
    <MotionWrapper
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      transition={{ type: 'spring', stiffness: 400, damping: 15 }}
      className="inline-block"
    >
      <MuiButton
        disabled={disabled}
        onClick={onClick}
        className={`${buttonStyles[variant]} ${className}`}
        disableElevation
      >
        {children}
      </MuiButton>
    </MotionWrapper>
  );
};

Button.propTypes = {
  variant: PropTypes.oneOf(['primary', 'secondary', 'tertiary']),
  children: PropTypes.node.isRequired,
  onClick: PropTypes.func,
  disabled: PropTypes.bool,
  className: PropTypes.string,
};