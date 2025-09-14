import styled from "styled-components";
import { colors } from "../../styles/themes";

export const ContactStyle = styled.section`
  background: linear-gradient(135deg, #f8f9fa 0%, ${colors.white} 100%);

  .form-group {
    margin-bottom: 1.5rem;
  }

  .form-group label {
    display: block;
    margin-bottom: 0.5rem;
    color: ${colors.black};
    font-weight: bold;
  }

  .form-group input,
  .form-group textarea {
    width: 100%;
    padding: 12px 15px;
    border: 2px solid #e1e5e9;
    border-radius: 10px;
    font-size: 1rem;
    transition: border-color 0.3s ease;
  }

  .form-group input:focus,
  .form-group textarea:focus {
    outline: none;
    border-color: ${colors.primary};
  }

  .submit-btn {
    background: linear-gradient(45deg, ${colors.primary}, ${colors.secondary});
    color: #0d131a;
    padding: 15px 30px;
    border: none;
    border-radius: 50px;
    cursor: pointer;
    font-weight: bold;
    font-size: 1rem;
    transition: all 0.3s ease;
    width: 100%;
  }

  .submit-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 25px #74b7d1ff;
  }
`;

export const ContactContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

export const ContactForm = styled.div`
  background: ${colors.white};
  padding: 3rem;
  border-radius: 20px;
  box-shadow: 0 15px 40px rgba(13, 19, 26, 0.1);
`;

export const ContactInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

export const ContactItem = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.5rem;
  background: ${colors.white};
  border-radius: 15px;
  box-shadow: 0 10px 30px rgba(13, 19, 26, 0.1);
  transition: transform 0.3s ease;
  cursor: pointer;

  &:hover {
    transform: translateX(10px);
  }
`;

export const ContactIcon = styled.div`
  font-size: 2rem;
  color: ${colors.primary};
  width: 60px;
  text-align: center;
`;

export const ContactDetails = styled.div`
  h4 {
    color: ${colors.black};
    margin-bottom: 0.5rem;

    p {
      color: #667;
    }
  }
`;
