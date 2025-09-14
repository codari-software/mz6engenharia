import styled from "styled-components";
import { colors } from "../../styles/themes";

export const HeaderStyle = styled.header`
  background: linear-gradient(135deg, #0d131a 0%, #1a2332 100%);
  color: #ffffff;
  padding: 1rem 0;
  position: fixed;
  width: 100%;
  top: 0;
  z-index: 1002;
  box-shadow: 0 4px 15px rgba(13, 19, 26, 0.3);

  h1 {
    font-size: 1.8rem;
    font-weight: bold;
    color: ${colors.primary};
  }

  nav {
    display: flex;
    justify-content: space-around;
    align-items: center;
  }

  ul {
    display: flex;
    list-style: none;
    gap: 2rem;

    @media (max-width: 768px) {
      display: none;
    }
  }

  img {
    width: 110px;
  }
`;
