import { FooterStyle } from "./styles";

function Footer() {
  const anoAtual = new Date().getFullYear();

  return (
    <FooterStyle>
      <div className="container">
        <p>
          &copy; {anoAtual} MZ6 Engenharia. Todos os direitos
          reservados.
        </p>
      </div>
    </FooterStyle>
  );
}

export default Footer;
