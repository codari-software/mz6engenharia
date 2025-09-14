import styled from "styled-components";
import { colors } from "../../styles/themes";

export const ServicesStyle = styled.section`
  padding: 80px 0;
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);

  .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
  }

  .section-title {
    text-align: center;
    font-size: 2.5rem;
    font-weight: 700;
    color: #2c3e50;
    margin-bottom: 60px;
    position: relative;

    &::after {
      content: "";
      position: absolute;
      bottom: -10px;
      left: 50%;
      transform: translateX(-50%);
      width: 80px;
      height: 4px;
      background: linear-gradient(
        45deg,
        ${colors.primary},
        ${colors.secondary}
      );
      border-radius: 2px;
    }
  }
`;

export const SliderContainer = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  gap: 20px; /* espaço entre os cards */
  overflow: hidden;

  /* área que contém os slides */
  .slides {
    display: flex;
    gap: 20px;
    flex: 1;
  }
`;

export const ServiceSlide = styled.div`
  flex: 1;
  min-width: 0; /* evita estourar o flex */
  max-width: calc(33.333% - 20px); /* 3 por linha */
  background: white;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  transition: all 0.3s ease;
  height: 350px;
  display: flex;
  flex-direction: column;

  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
  }

  .image-container {
    position: relative;

    img {
      width: 100%;
      height: 50px;
      object-fit: cover;
      transition: transform 0.3s ease;
    }

    .overlay {
      position: absolute;
      inset: 0;
      background: rgba(52, 152, 219, 0.9);
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 1rem;
      opacity: 0;
      transition: opacity 0.3s ease;

      span {
        color: white;
        font-weight: 600;
        font-size: 1rem;
        text-transform: uppercase;
        letter-spacing: 1px;
        word-break: break-word; // quebra palavras longas
        overflow-wrap: anywhere; // compatível com textos maiores
      }
    }

    &:hover {
      img {
        transform: scale(1.1);
      }

      .overlay {
        opacity: 1;
      }
    }

    @media (max-width: 1000px) {
      height: 200px;
      overflow: visible;

      .overlay span {
        font-size: 0.9rem;
      }
    }

    @media (max-width: 480px) {
      height: 150px;
      overflow: visible;

      .overlay span {
        font-size: 0.8rem;
      }
    }
  }

  .content {
    padding: 20px;
    flex: 1;
    display: flex;
    flex-direction: column;

    h3 {
      font-size: 1.3rem;
      font-weight: 600;
      color: #2c3e50;
      margin-bottom: 10px;
      line-height: 1.4;
    }

    p {
      color: #7f8c8d;
      line-height: 1.6;
      font-size: 0.95rem;
      flex: 1;
    }
  }
`;

export const Modal = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.9);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1002;
  padding: 20px;
`;

export const ModalContent = styled.div`
  background: white;
  border-radius: 15px;
  padding: 30px;
  max-width: 90vw;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;
  width: 900px;

  .modal-header {
    text-align: center;
    margin-bottom: 30px;

    h2 {
      font-size: 2rem;
      font-weight: 700;
      color: #2c3e50;
      margin-bottom: 10px;
    }

    p {
      color: #7f8c8d;
      font-size: 1.1rem;
      line-height: 1.6;
    }
  }

  .modal-image-container {
    position: relative;
    margin-bottom: 30px;
    border-radius: 10px;
    overflow: hidden;
  }

  .slider-button {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    background: rgba(255, 255, 255, 0.9);
    color: #3498db;
    border: none;
    border-radius: 50%;
    width: 50px;
    height: 50px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.3s ease;
    z-index: 10;
    box-shadow: 0 4px 15px rgba(52, 152, 219, 0.2);
  }

  .slider-button:hover {
    background: white;
    transform: translateY(-50%) scale(1.1);
  }

  .slider-button.prev {
    left: -15px;
  }

  .slider-button.next {
    right: -15px;
  }
`;

export const CloseButton = styled.button`
  position: absolute;
  top: 15px;
  right: 15px;
  background: #e74c3c;
  color: white;
  border: none;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  z-index: 1001;

  &:hover {
    background: #c0392b;
    transform: scale(1.1);
  }

  svg {
    font-size: 18px;
  }
`;

export const NavigationButton = styled.button`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(255, 255, 255, 0.9);
  color: #3498db;
  border: none;
  border-radius: 50%;
  width: 50px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  z-index: 1001;

  &:hover:not(:disabled) {
    background: white;
    transform: translateY(-50%) scale(1.1);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  &.prev {
    left: 15px;
  }

  &.next {
    right: 15px;
  }

  svg {
    font-size: 20px;
  }
`;

export const ImageGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 15px;
  margin-top: 20px;

  .thumbnail {
    cursor: pointer;
    border-radius: 8px;
    overflow: hidden;
    aspect-ratio: 1;
    border: 3px solid transparent;
    transition: all 0.3s ease;
    height: 400px;
    margin: 0 auto;

    &:hover {
      transform: scale(1.05);
    }

    &.active {
      border-color: #3498db;
      transform: scale(1.05);
    }

    img {
      width: 100%;
      height: 120%;
      object-fit: cover;
    }
  }
`;

// Estilos antigos mantidos para compatibilidade (caso ainda sejam usados)
export const ServicesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
  margin-top: 50px;
`;

export const ServicesCard = styled.div`
  background: white;
  padding: 40px 30px;
  border-radius: 15px;
  text-align: center;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  border: 1px solid #f1f2f6;

  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
  }

  .service-icon {
    font-size: 3rem;
    color: #3498db;
    margin-bottom: 20px;

    svg {
      filter: drop-shadow(0 4px 8px rgba(52, 152, 219, 0.3));
    }
  }

  h3 {
    font-size: 1.4rem;
    font-weight: 600;
    color: #2c3e50;
    margin-bottom: 15px;
  }

  p {
    color: #7f8c8d;
    line-height: 1.6;
  }
`;
