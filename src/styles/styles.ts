import { createGlobalStyle } from "styled-components";
import { colors } from "./themes";

export const GlobalStyles = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Arial', sans-serif;
  }

  html {
    scroll-behavior: smooth;
    scroll-padding-top: 80px;
  }

  a {
    text-decoration: none;

    &:hover {
        text-decoration: underline;
    }
  }

  ul a {
    color: ${colors.white};
  }

  section {
    padding: 80px 0;

    svg {
      color: ${colors.black};
      margin-right: 10px;
    }

    .section-title {
      text-align: center;
      font-size: 2.8rem;
      margin-bottom: 3rem;
      color: ${colors.black};
      position: relative;

      &::after {
        content: '';
            position: absolute;
            bottom: -10px;
            left: 50%;
            transform: translateX(-50%);
            width: 80px;
            height: 4px;
            background: linear-gradient(45deg, ${colors.primary}, ${colors.secondary});
            border-radius: 2px;
      }
    }
  }

  div {
    &.container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px;
    }
  }

  img {
    user-select: none;
    -webkit-user-select: none;
    -moz-user-select: none;
    -ms-user-select: none;
    -webkit-touch-callout: none;
    -webkit-user-drag: none;
  }
  
`;
