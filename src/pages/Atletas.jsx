import React from "react";
import HeroSection from "../components/HeroSection/HeroSection";
import ListAtletas from "../components/ListAtletas/ListAtletas";
import BrandSlider from "../components/BrandSlider/BrandSlider";
import { imageLoaderToHeroSection } from "../utils/imageLoaderToHeroSection"; 

function Atletas({ athletes }) {
  return (
    <>
      <HeroSection
        backgroundImage={`url(${imageLoaderToHeroSection.atletas})`}
        title="Atletas"
        description="Descubre a los atletas más destacados de todo Bolivia. Explora sus historias y logros en Bolvia."
      />
      <BrandSlider/>
      <ListAtletas athletes={athletes}></ListAtletas>
    </>
  );
}
export default Atletas;