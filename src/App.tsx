import About from "./containers/About";
import Header from "./components/Header";
import Hero from "./containers/Hero";
import Services from "./containers/Services";
import Contact from "./containers/Contact";
import Footer from "./components/Footer";
import MissionVisionValues from "./containers/MissionVisionValues";
import Who from "./containers/Who";

function App() {
  return (
    <>
      <Header />
      <Hero />
      <Who />
      <About />
      <Services />
      <MissionVisionValues />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
