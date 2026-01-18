import { Routes, Route, useLocation } from "react-router-dom"; 
import Header from "./components/Header";
import Home from "./pages/Home";
import Destination from "./pages/Destination";
import Crew from "./pages/Crew";
import Technology from "./pages/Technology";

export default function App() {
  const location = useLocation(); 

  //  Funçao para o Fundo
  const getBgClass = () => {
    if (location.pathname === "/destination") {
      return "bg-[url('/assets/destination/background-destination-mobile.jpg')] md:bg-[url('/assets/destination/background-destination-tablet.jpg')] lg:bg-[url('/assets/destination/background-destination-desktop.jpg')]";
    }

    if (location.pathname === "/crew") {
      return "bg-[url('/assets/crew/background-crew-mobile.jpg')] md:bg-[url('/assets/crew/background-crew-tablet.jpg')] lg:bg-[url('/assets/crew/background-crew-desktop.jpg')]";
    }

    if (location.pathname === "/technology") {
      return "bg-[url('/assets/technology/background-technology-mobile.jpg')] md:bg-[url('/assets/technology/background-technology-tablet.jpg')] lg:bg-[url('/assets/technology/background-technology-desktop.jpg')]";
    }
    
    return "bg-home-mobile md:bg-home-tablet lg:bg-home-tablet lg:bg-right";
  }

  return (
    <div
      className={`min-h-screen bg-cover bg-center bg-no-repeat transition-all duration-500 ${getBgClass()}`}
    >
      <Header />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/destination" element={<Destination />} />
          <Route path="/crew" element={<Crew />} />
          <Route path="/technology" element={<Technology />} />
        </Routes>
      </main>

    </div>
  )
}
