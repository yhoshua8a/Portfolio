// src/components/organisms/Navbar/Navbar.jsx
import React, { useState } from 'react';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: 'Projects', href: '#projects' },
    { label: 'About Me', href: '#about' },
    { label: 'Contact', href: '#contact' }
  ];

  return (
    <nav className="sticky top-0 z-50 w-full bg-canvas/75 backdrop-blur-md border-b border-brand-muted/20 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex justify-between items-center">
        
        {/* Logotipo con Efecto de Brillo de Carga */}
        <h1 className="text-xl font-bold tracking-tight text-content-primary font-sans select-none group cursor-pointer">
          <span className="text-brand inline-block transition-transform duration-300 group-hover:translate-x-1 bg-linear-to-r from-[#3b82f6] to-[#22d3ee] bg-clip-text text-transparent">
            yhoshua8a | Portfolio
          </span>
        </h1>

        {/* Links - Escritorio (Con la animación de la línea tecnológica) */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a 
              key={item.label} 
              href={item.href} 
              className="relative text-content-secondary hover:text-content-primary transition-colors duration-300 font-medium py-2 group text-xl"
            >
              {item.label}
              
              {/* Línea animada inferior estilo "Cyberpunk/Minimal" */}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-linear-to-r from-brand to-cyan-400 transition-all duration-300 group-hover:w-full ease-out shadow-[0_0_8px_#3b82f6]"></span>
            </a>
          ))}
        </div>

        {/* Botón Hamburguesa - Móvil con Micro-animación de rotación */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-content-primary focus:outline-none p-2 rounded-lg hover:bg-brand-muted/10 transition-colors"
          aria-label="Toggle menu"
        >
          <svg 
            className={`h-6 w-6 transform transition-transform duration-300 ${isOpen ? 'rotate-90' : 'rotate-0'}`} 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Menú Desplegable - Móvil con animación de cortina fluida */}
      <div 
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out border-brand-muted/20 ${
          isOpen ? 'max-h-60 opacity-100 border-b bg-canvas/95' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <div className="px-4 py-4 flex flex-col gap-2">
          {navItems.map((item) => (
            <a 
              key={item.label} 
              href={item.href} 
              onClick={() => setIsOpen(false)}
              className="text-content-secondary hover:text-brand hover:translate-x-2 transition-all duration-200 text-base font-medium py-2 block"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};