import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home.jsx";
import Atletas from "../pages/Atletas.jsx";
import Login from "../pages/Login.jsx";
import {imageAtletasCard} from '../utils/imageAtletasCard.js';


function AppRouter({ events }) {




  console.log(imageAtletasCard); // Verifica que las imágenes se importen correctamente
    // array de objetos de eventos
  const eventos = [
     {
      id: 1,
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQj417b4MjuABXlfYvnQT7VQ0mCbO-7VrIA1A&s',
      category: 'Padel',
      title: 'Qatar Airways Premier Padel Tour',
      date: '26 de Julio de 2025',
      location: 'Argentina',
    },
    {
      id: 2,
      image: 'https://i0.wp.com/www.acuakid.com/wp-content/uploads/2016/11/nadar.jpg?fit=949%2C507&ssl=1',
      category: 'Batalla',
      title: 'Final Nacional de Red Bull Batalla 2025 Argentina',
      date: '26 de Julio de 2025',
      location: 'Argentina',
    },
    {
      id: 3,
      image: 'https://imgmedia.libero.pe/652x365/libero/original/2023/04/26/644995e88a4a380beb09eb1d.webp',
      category: 'Hardline',
      title: 'Red Bull Hardline',
      date: '26 - 27 de Julio de 2025',
      location: 'Gales',
    },
    {
      id: 4,
      image: 'https://as01.epimg.net/masdeporte/imagenes/2021/08/18/reportajes/1629287252_471087_1632935001_noticiareportajes_grande.jpg',
      category: 'Drifting',
      title: 'Maestros del drifting',
      date: '26 de Julio de 2025',
      location: 'Polonia',
    },
    {
      id: 5,
      image: 'https://cloudfront-us-east-1.images.arcpublishing.com/infobae/7CN5WHBD65EDNMUM2CTYFVX4FU.jpg',
      category: 'Surf',
      title: 'Red Bull Cape Fear',
      date: 'Febrero - Marzo 2025',
      location: 'Australia',
    },
    {
      id: 6,
      image: 'https://upload.wikimedia.org/wikipedia/commons/0/05/Military_cyclists_in_pace_line.jpg',
      category: 'Ciclismo',
      title: 'Red Bull Rampage',
      date: 'Octubre 2025',
      location: 'Utah, USA',
    }
  ];
  const atletas = [
  {
    id: 1,
    nombre: "Sofía",
    apellido: "Gutiérrez",
    edad: 24,
    pais: "Bolivia",
    disciplina: "Ciclismo de montaña",
    rankingMundial: 12,
    patrocinadores: ["Red Bull", "Specialized"],
    competenciasGanadas: [
      { nombre: "Red Bull Rampage", año: 2023 },
      { nombre: "Tour Andino", año: 2022 }
    ],
    descripcion: "Atleta boliviana destacada por su técnica agresiva en descensos extremos.",
    imagen:  imageAtletasCard[1] // Utiliza la imagen del atleta desde el objeto imageAtletasCard
  },
  {
    id: 2,
    nombre: "Lucas",
    apellido: "Fernández",
    edad: 28,
    pais: "Argentina",
    disciplina: "Surf",
    rankingMundial: 8,
    patrocinadores: ["Quiksilver", "Red Bull"],
    competenciasGanadas: [
      { nombre: "Cape Fear", año: 2021 },
      { nombre: "Open Latino", año: 2020 }
    ],
    descripcion: "Surfista argentino con estilo fluido y gran dominio en olas grandes.",
    imagen: imageAtletasCard[2] // Utiliza la imagen del atleta desde el objeto imageAtletasCard
  },
  {
    id: 3,
    nombre: "Camila",
    apellido: "Rojas",
    edad: 22,
    pais: "Chile",
    disciplina: "Escalada deportiva",
    rankingMundial: 5,
    patrocinadores: ["La Sportiva", "Red Bull"],
    competenciasGanadas: [
      { nombre: "Copa Andina Boulder", año: 2023 }
    ],
    descripcion: "Camila combina fuerza y estrategia en rutas de alta dificultad.",
    imagen: imageAtletasCard[3] // Utiliza la imagen del atleta desde el objeto imageAtletasCard
  },
  {
    id: 4,
    nombre: "Diego",
    apellido: "Martínez",
    edad: 30,
    pais: "México",
    disciplina: "Drifting",
    rankingMundial: 15,
    patrocinadores: ["Toyota", "Red Bull"],
    competenciasGanadas: [
      { nombre: "Maestros del Drifting", año: 2022 }
    ],
    descripcion: "Piloto mexicano con estilo agresivo y precisión en curvas cerradas.",
    imagen: imageAtletasCard[4] // Utiliza la imagen del atleta desde el objeto imageAtletasCard
  },
  {
    id: 5,
    nombre: "Valentina",
    apellido: "Paredes",
    edad: 26,
    pais: "Perú",
    disciplina: "Freestyle Rap",
    rankingMundial: 3,
    patrocinadores: ["Red Bull"],
    competenciasGanadas: [
      { nombre: "Final Nacional Red Bull Batalla", año: 2023 },
      { nombre: "Batalla del Pacífico", año: 2022 }
    ],
    descripcion: "MC peruana con líricas afiladas y presencia escénica dominante.",
    imagen: imageAtletasCard[5] // Utiliza la imagen del atleta desde el objeto imageAtletasCard
  },
  {
    id: 6,
    nombre: "Tomás",
    apellido: "Rivera",
    edad: 27,
    pais: "Colombia",
    disciplina: "Parkour",
    rankingMundial: 9,
    patrocinadores: ["Nike", "Red Bull"],
    competenciasGanadas: [
      { nombre: "Urban Flow Bogotá", año: 2021 }
    ],
    descripcion: "Atleta urbano que domina saltos extremos y acrobacias fluidas.",
    imagen: imageAtletasCard[6] // Utiliza la imagen del atleta desde el objeto imageAtletasCard
  },
  {
    id: 7,
    nombre: "Ana",
    apellido: "Silva",
    edad: 25,
    pais: "Brasil",
    disciplina: "Skateboarding",
    rankingMundial: 6,
    patrocinadores: ["Vans", "Red Bull"],
    competenciasGanadas: [
      { nombre: "Skate Pro Rio", año: 2022 },
      { nombre: "X Games Brasil", año: 2021 }
    ],
    descripcion: "Skater brasileña con estilo técnico y gran control en rampas.",
    imagen: imageAtletasCard[7] // Utiliza la imagen del atleta desde el objeto imageAtletasCard
  },
  {
    id: 8,
    nombre: "Esteban",
    apellido: "Torres",
    edad: 29,
    pais: "Uruguay",
    disciplina: "Motocross",
    rankingMundial: 11,
    patrocinadores: ["KTM", "Red Bull"],
    competenciasGanadas: [
      { nombre: "MX Latinoamérica", año: 2023 }
    ],
    descripcion: "Motociclista uruguayo con saltos espectaculares y gran resistencia.",
    imagen: imageAtletasCard[8] // Utiliza la imagen del atleta desde el objeto imageAtletasCard
  },
  {
    id: 9,
    nombre: "Isabela",
    apellido: "Cruz",
    edad: 23,
    pais: "Ecuador",
    disciplina: "Snowboard",
    rankingMundial: 7,
    patrocinadores: ["Burton", "Red Bull"],
    competenciasGanadas: [
      { nombre: "SnowFest Andes", año: 2022 }
    ],
    descripcion: "Snowboarder ecuatoriana con estilo libre y técnica en halfpipe.",
    imagen: imageAtletasCard[9] // Utiliza la imagen del atleta desde el objeto imageAtletasCard
  },
  {
    id: 10,
    nombre: "Mateo",
    apellido: "López",
    edad: 31,
    pais: "Bolivia",
    disciplina: "Parapente acrobático",
    rankingMundial: 4,
    patrocinadores: ["Red Bull", "Ozone"],
    competenciasGanadas: [
      { nombre: "Sky Acrobat La Paz", año: 2023 },
      { nombre: "Andes Fly Tour", año: 2021 }
    ],
    descripcion: "Piloto boliviano que domina maniobras aéreas con precisión y estilo.",
    imagen: imageAtletasCard[10] // Utiliza la imagen del atleta desde el objeto imageAtletasCard
  }
  ];
  
    return (
            <Routes>
                <Route path="/" element={<Home events={eventos} />} />
                <Route path="/atletas" element={<Atletas athletes={atletas} />} />
                <Route path="/login" element={<Login  />} />
            </Routes>
                  
    );
}
export default AppRouter;
  