import React from "react";
import Typewriter from "typewriter-effect"; // Asegúrate de instalar este paquete si no lo has hecho
import './HeroSection.css'; // Asegúrate de que la ruta sea correcta para los estilos
function HeroSection({backgroundImage, title , description}) {
    return(
    // La sección principal del héroe.
    // La imagen de fondo se aplicará a este elemento a través de CSS.
    <section className="hero-section"  style={{backgroundImage}}>
      
      <div className="hero-overlay"></div>

      {/*
        Este div contiene el título y la descripción del héroe.
        Se posicionará sobre el overlay y la imagen de fondo.
      */}
      <div className="hero-content">
        <h1 className="hero-title">
          <Typewriter
            options={{
              strings: title, // Toma el título del prop
              autoStart: true,
              loop: true,
              delay: 75,
            }}
          />


        </h1>
        <p className="hero-description">
          <Typewriter
              onInit={(typewriter) => {
                typewriter
                  .typeString(description) // Solo escribe una vez
                  .start();              // Inicia el efecto
              }}
              options={{
                autoStart: true, // No se ejecuta automáticamente
                loop: false,      // No repite
                delay: 20,
              }}
          />

    
        </p>
      </div>
    </section>
    )
}
export default HeroSection;