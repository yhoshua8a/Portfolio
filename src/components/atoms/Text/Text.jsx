// src/components/atoms/Text/Text.jsx
import React from 'react';
import PropTypes from 'prop-types';
import Typography from '@mui/material/Typography';

const muiMapping = {
  h1: { variant: 'h1', component: 'h1' },
  h2: { variant: 'h2', component: 'h2' },
  h3: { variant: 'h3', component: 'h3' },
  'body-large': { variant: 'body1', component: 'p' },
  'body-regular': { variant: 'body2', component: 'p' },
  caption: { variant: 'caption', component: 'span' },
};

const variantStyles = {
  h1: 'text-4xl md:text-5xl font-bold tracking-tight text-content-primary font-sans',
  h2: 'text-2xl md:text-3xl font-semibold tracking-tight text-content-primary font-sans',
  h3: 'text-xl font-bold text-content-primary font-sans', // <-- Limpio, sin slates arbitrarios
  'body-large': 'text-lg text-content-secondary leading-relaxed font-sans',
  'body-regular': 'text-base text-content-secondary leading-relaxed font-sans',
  caption: 'text-xs font-mono tracking-wider uppercase text-content-secondary',
};
/**
 * Componente Atómico de Texto Semántico
 * @param {Object} props
 * @param {'h1'|'h2'|'h3'|'body-large'|'body-regular'|'caption'} props.variant - Estilo visual del texto
 * @param {React.ReactNode} props.children - Contenido del texto
 * @param {string} [props.className] - Clases adicionales de Tailwind
 */
export const Text = ({ variant, children, className = '' }) => {
  const mapping = muiMapping[variant] || muiMapping['body-regular'];

  return (
    <Typography
      variant={mapping.variant}
      component={mapping.component}
      className={`${variantStyles[variant]} ${className}`}
    >
      {children}
    </Typography>
  );
};

Text.propTypes = {
  variant: PropTypes.oneOf(['h1', 'h2', 'h3', 'body-large', 'body-regular', 'caption']).isRequired,
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
};