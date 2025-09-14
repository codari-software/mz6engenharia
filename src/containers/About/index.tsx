import { AboutFeatures, AboutGrid, AboutStyle, AboutText, Feature } from "./styles";
import { IoSettingsSharp } from "react-icons/io5";
import { IoIosPaper } from "react-icons/io";
import { TbTargetArrow } from "react-icons/tb";

function About() {
  return (
    <AboutStyle id="sobre">
      <div className="container">
        <h2 className="section-title">O que fazemos</h2>
        <AboutGrid>
          <AboutText>
            <p>
              Somos especialistas em consultoria e elaboração de laudos técnicos
              com foco em responsabilidade mecânica. Nossa equipe altamente
              qualificada oferece análises precisas e confiáveis para diversos
              setores industriais.
            </p>
            <p>
              Com anos de experiência no mercado, desenvolvemos soluções
              técnicas personalizadas que atendem às necessidades específicas de
              cada cliente, garantindo conformidade com normas técnicas e
              regulamentações vigentes.
            </p>
          </AboutText>
          <AboutFeatures>
            <Feature>
              <h3><IoSettingsSharp /> Análise Técnica Especializada</h3>
              <p>
                Avaliações detalhadas de equipamentos e sistemas mecânicos com
                metodologia científica comprovada.
              </p>
            </Feature>
            <Feature>
              <h3><IoIosPaper /> Laudos Personalizados</h3>
              <p>
                Documentos técnicos elaborados conforme necessidades específicas
                e padrões normativos.
              </p>
            </Feature>
            <Feature>
              <h3><TbTargetArrow /> Responsabilidade Técnica</h3>
              <p>
                Assumimos total responsabilidade técnica pelos laudos emitidos,
                com respaldo profissional.
              </p>
            </Feature>
          </AboutFeatures>
        </AboutGrid>
      </div>
    </AboutStyle>
  );
}

export default About;
