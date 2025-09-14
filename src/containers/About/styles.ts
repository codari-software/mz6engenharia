import styled from "styled-components";
import { colors } from "../../styles/themes";

export const AboutStyle = styled.section`
  background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
`;

export const AboutGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

export const AboutText = styled.div`
  font-size: 1.1rem;
  line-height: 1.8;
`;

export const AboutFeatures = styled.div`
  display: grid;
  gap: 1.5rem;
`;

export const Feature = styled.div`
  background: ${colors.white};
  padding: 2rem;
  border-radius: 15px;
  box-shadow: 0 10px 30px rgba(13, 19, 26, 0.1);
  border-left: 5px solid ${colors.primary};
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }

  h3 {
    color: ${colors.primary};
    margin-bottom: 1rem;
    font-size: 1.3rem;
    display: flex;
    align-items: center;
  }
`;
