import { useState } from "react";
import { FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa";

import Brinquedo1 from "../../assets/servicos/brinquedos/servico1.jpg";
import Brinquedo2 from "../../assets/servicos/brinquedos/servico2.jpg";

import Ar1 from "../../assets/servicos/ar/servico1.jpg";
import Ar2 from "../../assets/servicos/ar/servico2.jpg";

import NR11 from "../../assets/servicos/nr11/servico1.jpg";
import NR112 from "../../assets/servicos/nr11/servico2.jpg";

import NR12 from "../../assets/servicos/nr12/servico1.jpg";
import NR122 from "../../assets/servicos/nr12/servico2.jpg";

import NR13 from "../../assets/servicos/nr13/servico1.jpg";
import NR132 from "../../assets/servicos/nr13/servico2.jpg";

import Gas1 from "../../assets/servicos/gas/servico1.jpg";
import Gas2 from "../../assets/servicos/gas/servico2.jpg";

import Exaustao1 from "../../assets/servicos/exaustao/servico1.jpg";

import Maquinas1 from "../../assets/servicos/maquinas/servico1.jpg";
import Maquinas2 from "../../assets/servicos/maquinas/servico2.jpg";

import Andaime1 from "../../assets/servicos/andaimes/servico1.jpg";
import Andaime2 from "../../assets/servicos/andaimes/servico2.jpg";

import Gerador1 from "../../assets/servicos/geradores/servico1.jpg";
import Gerador2 from "../../assets/servicos/geradores/servico2.jpg";

import Elevador1 from "../../assets/servicos/elevadores/servico1.jpg";

import Veiculo1 from "../../assets/servicos/veiculos/servico1.jpg";
import Veiculo2 from "../../assets/servicos/veiculos/servico2.jpg";


import {
  ServicesStyle,
  SliderContainer,
  ServiceSlide,
  Modal,
  ModalContent,
  CloseButton,
  NavigationButton,
  ImageGrid,
} from "./styles";

const servicesData = [
  {
    id: 1,
    title: "Laudos de Brinquedos",
    description:
      "Todo buffet infantil ou estabelecimento com brinquedos de diversão em SP deve apresentar Laudo Técnico com ART para obter ou renovar o alvará de funcionamento. Esse laudo precisa ser renovado a cada 6 meses. Estabelecimentos já licenciados tiveram 3 meses de prazo, a partir da publicação dos decretos, para entregar o documento à autoridade responsável.",
    mainImage: Brinquedo1,
    gallery: [Brinquedo2],
  },
  {
    id: 2,
    title: "Laudo de AR Condicionado PMOC",
    description:
      "A LEI Nº 13.589, de 4 de janeiro de 2018, torna obrigatória a elaboração e implementação do PMOC em sistemas de climatização em edificações de uso público e coletivo. Esta lei visa assegurar a qualidade do ar interior, protegendo a saúde dos ocupantes e prevenindo a propagação de doenças respiratórias.",
    mainImage: Ar1,
    gallery: [Ar2],
  },
  {
    id: 3,
    title: "Laudo de NR11 e Sistemas Transportadores",
    description:
      "Laudo Técnico para Empilhadeiras, Pontes Rolantes, Caminhão Munck, Monta Carga, Talhas Elétricas e etc... Mantenha seus Equipamentos APTOS para o uso, comprovamos para seus clientes e contra possíveis fiscalizações através da nossa Vistoria Técnica, Laudo Técnico e A.R.T.",
    mainImage: NR11,
    gallery: [NR112],
  },
  {
    id: 4,
    title: "Laudo de NR12",
    description:
      "A Norma Regulamentadora 12 (NR12) estabelece requisitos técnicos para garantir a integridade física dos trabalhadores que operam ou interagem com máquinas e equipamentos. O MTE exige que todas as empresas realizem adequações e inspeções periódicas para assegurar que seus equipamentos estejam em conformidade com esta norma.",
    mainImage: NR12,
    gallery: [NR122],
  },
  {
    id: 5,
    title: "Laudo de NR13",
    description:
      "A Norma Regulamentadora 13 (NR-13) estabelece requisitos obrigatórios para garantir a segurança operacional de caldeiras, vasos de pressão e tubulações, prevenindo acidentes e garantindo a integridade dos trabalhadores. Empresas que utilizam esses equipamentos devem realizar inspeções periódicas e manter documentação técnica atualizada para cumprir as exigências legais.",
    mainImage: NR13,
    gallery: [NR132],
  },
  {
    id: 6,
    title: "Teste de Estanqueidade de Gás",
    description:
      "O teste de estanqueidade verifica vazamentos em sistemas pressurizados, garantindo segurança e eficiência. Inclui avaliação, execução, laudo técnico e recomendações corretivas, sendo essencial para indústrias que buscam evitar falhas e riscos ambientais.",
    mainImage: Gas1,
    gallery: [Gas2],
  },
  {
    id: 7,
    title: "Laudo de Exaustão para Cozinhas",
    description:
      "Sistemas de ventilação e exaustão para cozinhas profissionais Estabelecemos os princípios gerais para projeto, instalação, operação e manutenção de sistemas de ventilação e exaustão para cozinhas profissionais, com ênfase na segurança contra incêndio e no controle ambiental.",
    mainImage: Exaustao1,
    gallery: [],
  },
  {
    id: 8,
    title: "Laudo Técnico de Máquinas Pesadas",
    description:
      "Laudo técnico para escavadeiras, retroescavadeiras, pás carregadeiras, rolos compactadores, bobcats, recicladoras de asfalto, tratores agrícolas, implementos agrícolas e todos os tipos de máquinas de grande porte.",
    mainImage: Maquinas1,
    gallery: [Maquinas2],
  },
  {
    id: 9,
    title: "Laudo Técnico de Andaimes",
    description:
      "Garantimos a segurança de andaimes conforme NBR 6494, NR18 e NR35, avaliando sua estrutura e a proteção de quem trabalha ou transita neles. Atendemos construções civis, reformas e empresas de diversos setores, em obras novas ou já elevadas.",
    mainImage: Andaime1,
    gallery: [Andaime2],
  },
  {
    id: 9,
    title: "Laudo Técnico de Geradores",
    description:
      "Realizamos inspeções em geradores, garantindo operação segura e eficiente. Emitimos laudos técnicos e ART, avaliando integridade mecânica, elétrica e desempenho, além de identificar riscos e recomendar melhorias, assegurando conformidade com as normas de segurança.",
    mainImage: Gerador1,
    gallery: [Gerador2],
  },
  {
    id: 10,
    title: "Laudo Técnico de Elevadores",
    description:
      "Auditoria técnica de elevadores com laudo e fotovistoria de casa de máquinas, caixa de corrida, poço, portas e cabina. Avaliamos integridade, segurança, qualidade e desempenho, emitimos laudo descritivo com fotos, recomendamos reparos ou substituições, e analisamos propostas e o RIA (Resultado de Inspeção Anual).",
    mainImage: Elevador1,
    gallery: [],
  },
  {
    id: 11,
    title: "Laudo Técnico de Modificação de Veículos",
    description:
      "Serviços de laudo técnico e A.R.T. para aprovação, perícia ou atendimento legal, incluindo mudança de categoria de veículos (carga, passageiros, ambulâncias, motofrete), legalização de carros adaptados e adaptações de veículos em geral.",
    mainImage: Veiculo1,
    gallery: [Veiculo2],
  },
];

type Service = {
  id: number;
  title: string;
  description: string;
  mainImage: string;
  gallery: string[];
};

function Services() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const [currentServiceIndex, setCurrentServiceIndex] = useState(0);
  const itemsPerSlide = 3;

  const openModal = (service: Service) => {
    setSelectedService(service);
    setCurrentImageIndex(0);
    setModalOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedService(null);
    document.body.style.overflow = "unset";
  };

  const nextImage = () => {
    if (
      selectedService &&
      currentImageIndex < selectedService.gallery.length - 1
    ) {
      setCurrentImageIndex(currentImageIndex + 1);
    }
  };

  const prevImage = () => {
    if (currentImageIndex > 0) {
      setCurrentImageIndex(currentImageIndex - 1);
    }
  };

  const goToImage = (index: number) => {
    setCurrentImageIndex(index);
  };

  const totalSlides = Math.ceil(servicesData.length / itemsPerSlide);

  const nextService = () => {
    setCurrentServiceIndex((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
  };

  const prevService = () => {
    setCurrentServiceIndex((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
  };

  const start = currentServiceIndex * itemsPerSlide;
  const end = start + itemsPerSlide;
  const currentService = servicesData.slice(start, end);

  return (
    <ServicesStyle id="servicos">
      <div className="container">
        <h2 className="section-title">Nossos Serviços</h2>
        <SliderContainer>
          {!modalOpen && (
            <NavigationButton className="prev" onClick={prevService}>
              <FaChevronLeft />
            </NavigationButton>
          )}

          {currentService.map((service: Service) => (
            <ServiceSlide
              key={service.id}
              onClick={() => {
                if (service.gallery.length > 0) {
                  openModal(service);
                }
              }}
            >
              <div className="image-container">
                <img src={service.mainImage} alt={service.title} />
                {service.gallery.length > 0 && (
                  <div className="overlay">
                    <span>Ver Galeria</span>
                  </div>
                )}
              </div>
              <div className="content">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            </ServiceSlide>
          ))}

          {!modalOpen && (
            <NavigationButton className="next" onClick={nextService}>
              <FaChevronRight />
            </NavigationButton>
          )}
        </SliderContainer>

        {modalOpen && selectedService && (
          <Modal onClick={closeModal}>
            <ModalContent
              onClick={(e: { stopPropagation: () => unknown }) =>
                e.stopPropagation()
              }
            >
              <CloseButton onClick={closeModal}>
                <FaTimes />
              </CloseButton>

              <div className="modal-header">
                <h2>{selectedService.title}</h2>
                <p>{selectedService.description}</p>
              </div>

              <div className="modal-image-container">
                {selectedService.gallery.length > 1 && (
                  <>
                    <button className="slider-button prev" onClick={prevImage}>
                      <FaChevronLeft />
                    </button>
                    <button className="slider-button next" onClick={nextImage}>
                      <FaChevronRight />
                    </button>
                  </>
                )}
              </div>

              <ImageGrid>
                {selectedService.gallery.map((image, index) => (
                  <div
                    key={index}
                    className={`thumbnail ${
                      index === currentImageIndex ? "active" : ""
                    }`}
                    onClick={() => goToImage(index)}
                  >
                    <img src={image} alt={`Thumbnail ${index + 1}`} />
                  </div>
                ))}
              </ImageGrid>
            </ModalContent>
          </Modal>
        )}
      </div>
    </ServicesStyle>
  );
}

export default Services;
