// src/components/Footer/Footer.jsx
import React from 'react';
import './Footer.css'; // Importa los estilos específicos del Footer

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        {/* Sección de Enlaces */}
        <div className="footer-links">
          <a href="#" className="footer-link">Política de Privacidad</a>
          <a href="#" className="footer-link">Términos de Servicio</a>
          <a href="#" className="footer-link">Contacto</a>
          <a href="#" className="footer-link">Empleo</a>
        </div>

        {/* Sección de Redes Sociales (ejemplo con iconos SVG simples) */}
        <div className="footer-social">
          {/* Icono de Instagram */}
          <a href="#" className="social-icon" aria-label="Instagram">
            <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
              <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4c0 3.2-2.6 5.8-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8C2 4.6 4.6 2 7.8 2zm-.2 2A2.6 2.6 0 0 0 5 7.6v8.8A2.6 2.6 0 0 0 7.6 19h8.8a2.6 2.6 0 0 0 2.6-2.6V7.6A2.6 2.6 0 0 0 16.4 5H7.6zM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm6.5-9a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z"/>
            </svg>
          </a>
          {/* Icono de Twitter/X */}
          <a href="#" className="social-icon" aria-label="Twitter">
            <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.13l-6.07-8.04L4.368 21.75H1.05l7.82-8.917L2.25 2.25H8.03l4.713 6.237L18.244 2.25zm-2.91 17.5l-1.537-.999L7.487 3.5H5.185l8.04 10.66L18.71 20.75h2.305l-8.04-10.66z"/>
            </svg>
          </a>
          {/* Icono de Facebook */}
          <a href="#" className="social-icon" aria-label="Facebook">
            <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
              <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.776-3.89 1.094 0 2.24.195 2.24.195v2.45h-1.267c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33V22C18.343 21.128 22 16.991 22 12z"/>
            </svg>
          </a>
        </div>
      </div>
      <div className="footer-copyright">
        &copy; {new Date().getFullYear()} Red Bull. Todos los derechos reservados.
      </div>
    </footer>
  );
}

export default Footer;
