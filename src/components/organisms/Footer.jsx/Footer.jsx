// src/components/organisms/Footer/Footer.jsx
import React from 'react';

export const Footer = () => {
  // English identifiers and links for the tech channels
  const socialLinks = [
    {
      id: 'github',
      name: 'GitHub',
      url: 'https://github.com/yhoshua8a', 
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.483 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
        </svg>
      )
    },
    {
      id: 'linkedin',
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/yhoshua-ochoa-721333123/', 
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
      )
    },
    {
      id: 'email',
      name: 'Email',
      url: 'mailto:yhoshua8a@gmail.com', 
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L22 8m-9 11h.01M21 16v2a2 2 0 01-2 2H5a2 2 0 01-2-2v-2m18-8l-8 5-8-5V6a2 2 0 012-2h14a2 2 0 012 2v2z" />
        </svg>
      )
    }
  ];

  return (
    <footer id="contact" className="w-full py-16 bg-[#0d1117] border-t border-brand-muted/10 relative overflow-hidden">
      
      {/* AMBIENT GLOW SYSTEM */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-linear-to-t from-[#3b82f6]/10 to-transparent blur-3xl rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 flex flex-col items-center gap-8">
        
        {/* CALL TO ACTION HEADLINE WITH YOUR BLUE-CYAN GRADIENT */}
        <div className="text-center">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-content-primary font-sans">
            Let's build something <span className="bg-linear-to-r from-[#3b82f6] to-[#22d3ee] bg-clip-text text-transparent font-extrabold">exceptional</span>
          </h2>
          <p className="text-content-secondary text-sm font-mono mt-2 uppercase tracking-wider">
            Available for technical leadership & core development
          </p>
        </div>

        {/* SOCIAL LINKS ROW */}
        <div className="flex items-center gap-6">
          {socialLinks.map((link) => (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.name}
              /* v4 Note: Usamos bordes y sombras reactivas combinando tu azul y el cian en el hover */
              className="p-3 text-content-secondary bg-surface/30 border border-brand-muted/10 rounded-xl transition-all duration-300 ease-out hover:text-[#22d3ee] hover:border-[#3b82f6]/40 hover:bg-[#3b82f6]/5 hover:scale-110 hover:shadow-[0_0_15px_rgba(59,130,246,0.15)] group"
            >
              {link.icon}
            </a>
          ))}
        </div>

        {/* BOTTOM METADATA */}
        <div className="w-full border-t border-brand-muted/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs font-mono text-content-secondary">
            &copy; {new Date().getFullYear()} // ALL RIGHTS RESERVED
          </p>
          <p className="text-xs font-mono text-content-secondary flex items-center gap-1">
            Built with 
            <span className="text-[#3b82f6] font-bold">Vite</span> 
            + 
            <span className="text-[#22d3ee] font-bold">Tailwind v4</span>
          </p>
        </div>

      </div>
    </footer>
  );
};