import styled from "styled-components";
import { colors } from "../../styles/themes";

export const Section = styled.section`
  padding: 80px 0;
  background: linear-gradient(
    135deg,
    ${colors.white} 0%,
    #f8f9fa 50%,
    ${colors.white} 100%
  );
  position: relative;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="10" cy="20" r="1" fill="%2374b7d1" opacity="0.1"/><circle cx="90" cy="80" r="1.5" fill="%2318272e" opacity="0.05"/><circle cx="30" cy="70" r="0.5" fill="%2374b7d1" opacity="0.15"/></svg>')
      repeat;
    pointer-events: none;
  }
`;

export const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  position: relative;
  z-index: 2;
`;

export const SectionTitle = styled.h2`
  text-align: center;
  font-size: 3rem;
  margin-bottom: 4rem;
  color: ${colors.secondary};
  position: relative;
  font-weight: 700;

  &::after {
    content: "";
    position: absolute;
    bottom: -15px;
    left: 50%;
    transform: translateX(-50%);
    width: 100px;
    height: 4px;
    background: linear-gradient(45deg, ${colors.primary}, ${colors.secondary});
    border-radius: 2px;
  }

  @media (max-width: 768px) {
    font-size: 2.2rem;
  }
`;

export const MVVGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 3rem;
  margin-bottom: 4rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

export const MVVCard = styled.div`
  background: ${colors.white};
  padding: 3rem 2.5rem;
  border-radius: 20px;
  box-shadow: 0 15px 40px rgba(24, 39, 46, 0.1);
  transition: all 0.4s ease;
  position: relative;
  border: 1px solid rgba(116, 183, 209, 0.1);
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 5px;
    background: linear-gradient(45deg, ${colors.primary}, ${colors.secondary});
  }

  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 25px 60px rgba(24, 39, 46, 0.15);
    border-color: ${colors.primary};
  }

  @media (max-width: 768px) {
    padding: 2rem 1.5rem;
  }
`;

export const MVVIcon = styled.div`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: linear-gradient(135deg, ${colors.primary}, #5da3bf);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 2rem;
  color: ${colors.white};
  box-shadow: 0 10px 30px rgba(116, 183, 209, 0.3);

  svg {
    width: 40px;
    height: 40px;
    margin-left: 7px;
  }
`;

export const MVVTitle = styled.h3`
  font-size: 1.8rem;
  font-weight: 700;
  text-align: center;
  margin-bottom: 1.5rem;
  color: ${colors.secondary};
  text-transform: uppercase;
  letter-spacing: 1px;

  @media (max-width: 768px) {
    font-size: 1.5rem;
  }
`;

export const MVVContent = styled.p`
  font-size: 1.1rem;
  line-height: 1.8;
  color: #4a5568;
  text-align: center;

  strong {
    color: ${colors.secondary};
  }

  @media (max-width: 768px) {
    font-size: 1rem;
  }
`;

export const ValueLine = styled.div`
  margin-bottom: 5px;

  &:last-child {
    margin-bottom: 0;
  }
`;
