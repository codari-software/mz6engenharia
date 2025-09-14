import styled from "styled-components";

export const Section = styled.section`
  max-width: 1200px;
  margin: 80px auto;
  padding: 60px 20px;
  border-radius: 20px;
  background: #f9fafc;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);

  .container {
    max-width: 900px;
    margin: 0 auto;
    line-height: 1.8;
    color: #334155;
    font-size: 1.1rem;
    text-align: justify;
  }

  p {
    margin-bottom: 20px;
  }

  @media (max-width: 768px) {
    padding: 40px 15px;

    .section-title {
      font-size: 1.8rem;
    }

    .container {
      font-size: 1rem;
      text-align: left;
    }
  }
`;
