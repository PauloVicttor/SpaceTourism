import { useState } from "react";


const planets = [
  {
    name: "Moon",
    image: "/assets/destination/image-moon.png",
    description: "See our planet as you’ve never seen it before. A perfect relaxing trip away to help regain perspective and come back refreshed. While you’re there, take in some history by visiting the Luna 2 and Apollo 11 landing sites.",
    distance: "384,400 km",
    travel: "3 days"
  },
  {
    name: "Mars",
    image: "/assets/destination/image-mars.png",
    description: "Don’t forget to pack your hiking boots. You’ll need them to tackle Olympus Mons, the tallest planetary mountain in our solar system. It’s two and a half times the size of Everest!",
    distance: "225 mil. km",
    travel: "9 months"
  },
  {
    name: "Europa",
    image: "/assets/destination/image-europa.png",
    description: "The smallest of the four Galilean moons orbiting Jupiter, Europa is a winter lover’s dream. With an icy surface, it’s perfect for a bit of ice skating, curling, hockey, or simple relaxation in your snug wintery cabin.",
    distance: "628 mil. km",
    travel: "3 years"
  },
  {
    name: "Titan",
    image: "/assets/destination/image-titan.png",
    description: "The only moon known to have a dense atmosphere other than Earth, Titan is a home away from home (just a few hundred degrees colder!). As a bonus, you get striking views of the Rings of Saturn.",
    distance: "1.6 bil. km",
    travel: "7 years"
  }
];

export default function Destination() {
  //  primeiro planeta (Moon)
  const [selectedPlanet, setSelectedPlanet] = useState(planets[0]);

  return (
    <div className="flex flex-col items-center lg:items-start max-w-[1100px] mx-auto px-6 pb-12 pt-6 md:pt-12 lg:pt-20">
      
      {/* TÍTULO DA PÁGINA (01 PICK YOUR DESTINATION) */}
      <h5 className="text-white text-base md:text-xl lg:text-[28px] font-barlow uppercase tracking-[4px] mb-8 md:mb-16 md:self-start text-center md:text-left w-full">
        <span className="font-bold text-white/25 mr-4">01</span> Pick your destination
      </h5>

      <div className="flex flex-col lg:flex-row items-center justify-between w-full lg:gap-20">
        
        {/* --- LADO ESQUERDO: IMAGEM --- */}
        <div className="flex-1 flex justify-center mb-8 lg:mb-0">
          <img 
            src={selectedPlanet.image} 
            alt={selectedPlanet.name} 
            className="w-[170px] md:w-[300px] lg:w-[445px] transition-all duration-500" 
          />
        </div>

        {/* --- TEXTO E MENU --- */}
        <div className="flex-1 text-center lg:text-left max-w-md">
          
          {/* MENU DAS ABAS (Moon, Mars, etc) */}
          <nav className="flex justify-center lg:justify-start gap-8 mb-8">
            {planets.map((planet) => (
              <button
                key={planet.name}
                onClick={() => setSelectedPlanet(planet)}
                className={`uppercase font-barlow text-sm md:text-base tracking-[2px] pb-3 border-b-[3px] transition-colors
                  ${selectedPlanet.name === planet.name 
                    ? "text-white border-white" 
                    : "text-[#D0D6F9] border-transparent hover:border-white/50" 
                  }`}
              >
                {planet.name}
              </button>
            ))}
          </nav>

          {/* NOME DO PLANETA */}
          <h1 className="text-white text-[56px] md:text-[80px] lg:text-[100px] font-bellefair uppercase mb-4">
            {selectedPlanet.name}
          </h1>

          {/* DESCRIÇÃO */}
          <p className="text-[#D0D6F9] text-[15px] md:text-base lg:text-lg font-barlow leading-relaxed mb-10 min-h-[100px]">
            {selectedPlanet.description}
          </p>

          <hr className="border-[#383B4B] mb-8" />

          {/* RODAPÉ  */}
          <div className="flex flex-col md:flex-row gap-8 justify-center lg:justify-start uppercase text-center lg:text-left">
            <div className="flex flex-col gap-3">
              <p className="text-[#D0D6F9] font-barlow text-sm tracking-[2px]">Avg. Distance</p>
              <p className="text-white font-bellefair text-2xl">{selectedPlanet.distance}</p>
            </div>
            <div className="flex flex-col gap-3">
              <p className="text-[#D0D6F9] font-barlow text-sm tracking-[2px]">Est. Travel Time</p>
              <p className="text-white font-bellefair text-2xl">{selectedPlanet.travel}</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}