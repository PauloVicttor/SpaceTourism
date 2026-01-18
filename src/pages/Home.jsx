import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen w-full flex flex-col lg:fixed lg:inset-0 lg:overflow-hidden">
      
      {/* CONTAINER DE CONTEÚDO */}
      <div className="flex-1 flex flex-col lg:flex-row items-center justify-between max-w-[1100px] mx-auto px-6 pb-12 pt-32 lg:pt-0 w-full">
        
        {/* --- BLOCO DA ESQUERDA (TEXTOS) --- */}
        <div className="text-center lg:text-left max-w-lg">
          <h5 className="text-[#D0D6F9] text-base md:text-xl lg:text-[28px] tracking-[4px] font-barlow uppercase mb-6">
            So, you want to travel to
          </h5>
          
          <h1 className="text-white text-[80px] md:text-[150px] font-bellefair uppercase leading-none mb-6">
            Space
          </h1>

          <p className="text-[#D0D6F9] text-[15px] md:text-base lg:text-lg font-barlow leading-relaxed">
            Let’s face it; if you want to go to space, you might as well genuinely go to 
            outer space and not hover kind of on the edge of it. Well sit back, and relax 
            because we’ll give you a truly out of this world experience!
          </p>
        </div>

        {/* --- BOTÃO EXPLORE --- */}
        <div className="mt-20 lg:mt-0">
          <Link 
            to="/destination" 
            className="relative group flex items-center justify-center w-[150px] h-[150px] md:w-[242px] md:h-[242px] bg-white rounded-full z-10"
          >
            {/* Efeito de Aura */}
            <div className="absolute w-full h-full bg-white/10 rounded-full scale-0 group-hover:scale-[1.5] transition-transform duration-500 ease-in-out -z-10"></div>
            
            <span className="text-[#0B0D17] text-xl md:text-[32px] font-bellefair uppercase tracking-[2px]">
              Explore
            </span>
          </Link>
        </div>

      </div>
    </div>
  )
}