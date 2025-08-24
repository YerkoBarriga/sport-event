import React from 'react';
import { imageBrandSlide } from '../../utils/imageBrandSlide.js';
import './BrandSlider.css';

function BrandSlider() {
  const visibleBrands = Object.values(imageBrandSlide).filter(Boolean); // Filtra logos válidos
  const duplicatedBrands = [...visibleBrands, ...visibleBrands]; // Scroll infinito

  return (
    <div className="brand-slider-wrapper">
      <h1 className="brand-slider-title">Estas empresas apoyan al deporte</h1>
      <div className="brand-slider-container">
        <div className="brand-slider-track">
          {duplicatedBrands.map((brand, index) => (
            <div className="brand-slider-item" key={index}>
              <img src={brand} alt={`Logo ${index}`} />
            </div>
          ))}
        </div>
      </div>
      <p className="brand-slider-note">
        * Algunos logos pueden desaparecer temporalmente por cambios en patrocinio.
      </p>
    </div>
  );
}

export default BrandSlider;