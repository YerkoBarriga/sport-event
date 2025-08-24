import HeroSection from '../components/HeroSection/HeroSection';
import EventList from '../components/EventList.jsx/EventList.jsx';
import BrandSlider from '../components/BrandSlider/BrandSlider';
import { imageLoaderToHeroSection } from "../utils/imageLoaderToHeroSection"; 

function Home({ events }) {
  return (
    <>
        <HeroSection
          backgroundImage={`url(${imageLoaderToHeroSection.eventos})`} // Utiliza la imagen de eventos
          title="Eventos"
          description="Descubre los eventos deportivos en Bolivia . Explora el calendario de eventos para ver eventos pasados y futuros: ciclismo, automovilismo, surf, deportes de invierno, música, videojuegos y mucho más"
         /> {/* Renderiza la sección del héroe */}
        <BrandSlider /> {/* Renderiza el slider de marcas */}
        <EventList events={events} /> {/* Renderiza la lista de eventos */}
    </>
   
  );
}
export default Home;