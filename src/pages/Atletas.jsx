import HeroSection from "../components/HeroSection/HeroSection";
import ListAtletas from "../components/ListAtletas/ListAtletas";
import { imageLoaderToHeroSection } from "../utils/imageLoaderToHeroSection"; 

function Atletas({ athletes }) {
  console.log('Athletes jsx ',athletes);
  return (
    <>
      <HeroSection
        backgroundImage={`url(${imageLoaderToHeroSection.atletas})`}
        title="Atletas"
        description="Descubre a los atletas más destacados de todo Bolivia. Explora sus historias y logros en Bolvia."
      />
      <ListAtletas athletes={athletes}></ListAtletas>
    </>
  );
}
export default Atletas;