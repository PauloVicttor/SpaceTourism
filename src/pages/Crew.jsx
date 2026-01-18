import { useState } from "react";

const crewMembers = [
  {
    name: "Douglas Hurley",
    images: {
      png: "/assets/crew/image-douglas-hurley.png",
      webp: "/assets/crew/image-douglas-hurley.webp"
    },
    role: "Commander",
    bio: "Douglas Gerald Hurley is an American engineer, former Marine Corps pilot and former NASA astronaut. He launched into space for the third time as commander of Crew Dragon Demo-2."
  },
  {
    name: "Mark Shuttleworth",
    images: {
      png: "/assets/crew/image-mark-shuttleworth.png",
      webp: "/assets/crew/image-mark-shuttleworth.webp"
    },
    role: "Mission Specialist",
    bio: "Mark Richard Shuttleworth is the founder and CEO of Canonical, the company behind the Linux-based Ubuntu operating system. Shuttleworth became the first South African to travel to space as a space tourist."
  },
  {
    name: "Victor Glover",
    images: {
      png: "/assets/crew/image-victor-glover.png",
      webp: "/assets/crew/image-victor-glover.webp"
    },
    role: "Pilot",
    bio: "Pilot on the first operational flight of the SpaceX Crew Dragon to the International Space Station. Glover is a commander in the U.S. Navy where he pilots an F/A-18.He was a crew member of Expedition 64, and served as a station systems flight engineer."
  },
  {
    name: "Anousheh Ansari",
    images: {
      png: "/assets/crew/image-anousheh-ansari.png",
      webp: "/assets/crew/image-anousheh-ansari.webp"
    },
    role: "Flight Engineer",
    bio: "Anousheh Ansari is an Iranian-American engineer and co-founder of Prodea Systems. Ansari was the fourth self-funded space tourist, the first self-funded woman to fly to the ISS, and the first Iranian in space."
  }
];

export default function Crew() {
  const [activeTab, setActiveTab] = useState(0);
  const activeMember = crewMembers[activeTab];

  return (
    <div className="min-h-screen w-full bg-transparent flex flex-col lg:fixed lg:inset-0 lg:overflow-hidden">
      
      {/* 1. TÍTULO */}
      <div className="relative w-full px-6 text-center mt-24 mb-6 md:mb-10 lg:absolute lg:top-32 lg:mt-0 lg:pl-40 lg:text-left lg:z-10">
        <h5 className="text-white text-base md:text-xl lg:text-[28px] font-barlow uppercase tracking-[4px]">
          <span className="font-bold text-white/25 mr-4">02</span> Meet your crew
        </h5>
      </div>

      {/* 2. CONTEÚDO PRINCIPAL (Flex) */}
      <div className="flex flex-col lg:flex-row items-center w-full flex-1 lg:h-full pb-12 lg:pb-0 lg:max-w-[1400px] lg:mx-auto">
        
        {/* --- COLUNA ESQUERDA (Texto + Bolinhas) --- */}
        <div className="flex flex-col w-full px-6 order-2 lg:order-1 lg:w-1/2 lg:pl-40 lg:items-start">
          
          {/* A. TEXTOS (Role, Name, Bio) */}
          <div className="text-center lg:text-left order-2 lg:order-1 pt-8 lg:pt-0">
            
            {/* ROLE (Cargo) */}
            <h4 className="font-bellefair uppercase text-white/50 text-[16px] md:text-[24px] lg:text-[32px] mb-2 md:mb-4">
              {activeMember.role}
            </h4>
            
            {/* NAME (Nome) */}
            <h1 className="font-bellefair uppercase text-white text-[24px] md:text-[40px] lg:text-[56px] leading-tight mb-4 md:mb-6 whitespace-nowrap">
              {activeMember.name}
            </h1>
            
            {/* BIO (Descrição) */}
            <p className="font-barlow text-[#D0D6F9] text-[15px] md:text-[16px] lg:text-[18px] leading-[25px] lg:leading-loose max-w-lg mx-auto lg:mx-0 min-h-[120px] lg:min-h-[180px]">
              {activeMember.bio}
            </p>
          </div>

          {/* BOLINHAS (Paginação) */}
          <div className="flex justify-center lg:justify-start gap-4 order-1 lg:order-2 lg:mt-12 lg:mb-0 md:mt-10 py-6 lg:py-0">
            {crewMembers.map((member, index) => (
              <button
                key={index}
                onClick={() => setActiveTab(index)}
                className={`w-2.5 h-2.5 lg:w-4 lg:h-4 rounded-full transition-all duration-300 
                  ${activeTab === index 
                    ? "bg-white" 
                    : "bg-white/20 hover:bg-white/50"
                  }`}
                aria-label={`Select crew member ${member.name}`}
              />
            ))}
          </div>
        </div>

        {/* --- COLUNA DIREITA (Imagem) --- */}
        <div className="w-[90%] md:w-full flex justify-center items-end order-1 lg:order-2 border-b border-white/20 lg:border-none lg:w-1/2 lg:h-full">
          <img
            src={activeMember.images.png}
            alt={activeMember.name}
            className="h-[35vh] md:h-[532px] lg:h-full lg:max-h-[700px] w-auto object-contain"
          />
        </div>

      </div>
    </div>
  );
}