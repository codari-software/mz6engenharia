import { HeroStyle } from "./style";
import HeroImagem from "../../assets/hero-image.jpg";

function Hero() {
  return (
    <HeroStyle id="inicio">
      <div className="hero-container">
        <div className="hero-content">
          <h1>Consultoria em Laudos Técnicos</h1>
          <p>Responsabilidade Mecânica com excelência e precisão técnica</p>
          <a href="#contato" className="cta-button">
            Solicite um Orçamento
          </a>
        </div>
        <div className="hero-image">
          <img 
            src={HeroImagem}
            alt="Engenheiro realizando análise técnica com equipamentos de medição"
            className="hero-img"
          />
        </div>
      </div>
    </HeroStyle>
  );
}

export default Hero;