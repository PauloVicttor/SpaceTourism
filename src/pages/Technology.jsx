import { useState } from "react";

const technologies = [
  {
    name: "Launch vehicle",
    images: {
      portrait: "/assets/technology/image-launch-vehicle-portrait.jpg",
      landscape: "/assets/technology/image-launch-vehicle-landscape.jpg"
    },
    description: "A launch vehicle or carrier rocket is a rocket-propelled vehicle used to carry a payload from Earth's surface to space, usually to Earth orbit or beyond. Our WEB-X carrier rocket is the most powerful in operation. Standing 150 metres tall, it's quite an awe-inspiring sight on the launch pad!"
  },
  {
    name: "Spaceport",
    images: {
      portrait: "/assets/technology/image-spaceport-portrait.jpg",
      landscape: "/assets/technology/image-spaceport-landscape.jpg"
    },
    description: "A spaceport or cosmodrome is a site for launching (or receiving) spacecraft, by analogy to a seaport for ships or an airport for aircraft. Based in the famous Cape Canaveral, our spaceport is ideally situated to take advantage of the Earth’s rotation for launch."
  },
  {
    name: "Space capsule",
    images: {
      portrait: "/assets/technology/image-space-capsule-portrait.jpg",
      landscape: "/assets/technology/image-space-capsule-landscape.jpg"
    },
    description: "A space capsule is an often-crewed spacecraft that uses a blunt-body reentry capsule to reenter the Earth's atmosphere without wings. Our capsule is where you'll spend your time during the flight. It includes a space gym, cinema, and plenty of other activities to keep you entertained."
  }
];

export default function Technology() {
  const [active, setActive] = useState(technologies[0]);

  return (
    <div className="min-h-screen w-full bg-transparent flex flex-col lg:fixed lg:inset-0 lg:overflow-hidden">
      
      {/* 1. TÍTULO */}
      <div className="relative w-full px-6 text-center mt-24 mb-8 lg:absolute lg:top-32 lg:mt-0 lg:pl-40 lg:text-left lg:mb-0 lg:z-10">
        <h5 className="text-white text-base md:text-xl lg:text-[28px] font-barlow uppercase tracking-[4px]">
          <span className="font-bold text-white/25 mr-4">03</span> Space launch 101
        </h5>
      </div>

      {/* 2. CONTEÚDO (Imagem + Texto) */}
      <div className="flex flex-col lg:flex-row items-center justify-between w-full lg:h-full lg:mt-0 pb-12 lg:pb-0">
        
        {/* --- ÁREA DA IMAGEM --- */}
        <div className="w-full lg:w-auto mb-8 lg:mb-0 order-first lg:order-last lg:absolute lg:right-0 lg:top-[55%] lg:-translate-y-1/2 flex justify-center lg:justify-end">
          
          {/* Mobile */}
          <img 
            src={active.images.landscape} 
            alt={active.name} 
            className="w-full h-auto object-cover lg:hidden block" 
          />
          
          {/* Desktop  */}
          <img 
            src={active.images.portrait} 
            alt={active.name} 
            className="hidden lg:block h-auto w-auto max-h-[50vh] xl:max-h-[600px] object-contain object-right" 
          />
        </div>

        {/* --- ÁREA DE TEXTO E BOTÕES --- */}
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16 px-6 lg:pl-40 w-full lg:w-auto lg:h-full lg:justify-center">
          
          {/* --- BOTÕES COM TRANSPARÊNCIA  --- */}
          <div className="flex lg:flex-col gap-4 lg:gap-8">
            {technologies.map((tech, index) => (
              <button
                key={index}
                onClick={() => setActive(tech)}
                className={`
                  relative overflow-hidden
                  w-10 h-10 md:w-16 md:h-16 lg:w-20 lg:h-20 rounded-full 
                  flex items-center justify-center
                  font-bellefair text-base md:text-2xl lg:text-[32px] 
                  transition-all duration-300 border
                  ${active.name === tech.name 
                    ? "bg-white text-[#0B0D17] border-white" // ATIVO: Sólido
                    : "bg-transparent text-white border-white/25 hover:border-white" 
                  }
                `}
              >
                {/* TRANSPARÊNCIA  */}
                {active.name !== tech.name && (
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70.7%] h-[70.7%] rotate-45 bg-transparent border-[100px] border-white/20 box-content -z-10"></div>
                )}
                
                <span className="relative z-10">{index + 1}</span>
              </button>
            ))}
          </div>

          {/* Texto */}
          <div className="text-center lg:text-left max-w-md lg:max-w-lg">
            <p className="font-barlow text-[#D0D6F9] tracking-[2px] uppercase text-sm md:text-base mb-2 md:mb-4">
              The terminology...
            </p>
            <h1 className="text-white text-[24px] md:text-[40px] lg:text-[56px] font-bellefair uppercase mb-4 leading-tight whitespace-nowrap">
              {active.name}
            </h1>
            <p className="font-barlow text-[#D0D6F9] text-[15px] md:text-base lg:text-lg leading-relaxed min-h-[100px] lg:pr-10">
              {active.description}
            </p>
          </div>
        </div>

      </div>
    </div>
  )
}