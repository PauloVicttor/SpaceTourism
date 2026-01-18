import { useState } from "react";
import { NavLink } from "react-router-dom";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false); 

  return (
    <header className="absolute z-50 w-full top-0 flex justify-between items-center p-6 md:p-0 md:pl-10 md:pt-6 lg:pt-10">
      
      {/* 1. LOGO */}
      <div className="flex-shrink-0">
        <img
          src="/assets/shared/logo.svg"
          alt="Space Logo"
          className="w-10 h-10 md:w-12 md:h-12"
        />
      </div>

      {/*  LINHA DECORATIVA (Desktop) */}
      <div className="hidden lg:block h-[1px] bg-white/25 w-full -mr-8 z-10 relative left-8"></div>

      {/*  ÍCONE HAMBURGUER (MOBILE) */}
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        className="md:hidden z-50 relative"
      >
        {isOpen ? (
          // Ícone Fechar (X)
          <img src="/assets/shared/icon-close.svg" alt="Close Menu" />
        ) : (
          // Ícone (Hambúrguer)
          <img src="/assets/shared/icon-hamburger.svg" alt="Open Menu" />
        )}
      </button>

      {/*  MENU DE NAVEGAÇÃO (Desktop & Mobile) */}
      <nav 
        className={`
          fixed md:relative top-0 right-0 h-screen md:h-24 w-[70%] md:w-auto 
          bg-white/5 backdrop-blur-xl md:backdrop-blur-md 
          flex flex-col md:flex-row gap-8 md:gap-10 
          pt-32 md:pt-0 pl-8 md:pl-12 pr-10 md:pr-10
          uppercase text-white tracking-[2px] text-sm md:text-base
          transition-transform duration-300 ease-in-out z-40
          ${isOpen ? "translate-x-0" : "translate-x-full md:translate-x-0"}
        `}
      >
        
        {/* LINKS MENU */}
        {[
          { path: "/", num: "00", name: "HOME" },
          { path: "/destination", num: "01", name: "DESTINATION" },
          { path: "/crew", num: "02", name: "CREW" },
          { path: "/technology", num: "03", name: "TECHNOLOGY" }
        ].map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            onClick={() => setIsOpen(false)} // Fecha o menu 
            className={({ isActive }) =>
              `h-10 md:h-full flex items-center border-r-[4px] md:border-r-0 md:border-b-[3px] 
               transition-colors hover:border-white/50
               ${isActive 
                 ? "border-white" 
                 : "border-transparent" 
               }`
            }
          >
            <span className="font-bold mr-3 w-5 md:w-auto">{item.num}</span> {item.name}
          </NavLink>
        ))}
      </nav>

    </header>
  );
}