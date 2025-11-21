import Footer from "./componentes/Footer/Footer";
import Header from "./componentes/Header/Header";
import Hero from "./componentes/Hero/Hero.jsx";
import HeroCards from "./componentes/HeroCards/HeroCards";
import RightelApp from "./componentes/RightelApp/RightelApp";
import RightelEvents from "./componentes/RightelEvents/RightelEvents";
import Suggestion from "./componentes/Suggestion/Suggestion.jsx";
import Trabord from "./componentes/Trabord/Trabord";
import Visitor from "./componentes/Visitor/Visitor.jsx";
export default function Home() {
  return (
     <div>
      <Hero/>
      <HeroCards/>
      <Suggestion/>
      <Visitor/>
      <Trabord/>
      <RightelApp/>
      <RightelEvents/>
     
     </div>
  );
}
