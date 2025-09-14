import { HeaderStyle } from "./styles";
import Logo from "/logo.jpg";

function Header() {
  return (
    <HeaderStyle>
      <nav>
        <img src={Logo} alt="Logo da Empresa" width={80} />
        <ul>
          <li>
            <a href="#inicio">Início</a>
          </li>
          <li>
            <a href="#who">Sobre mim</a>
          </li>
          <li>
            <a href="#sobre">O que fazemos</a>
          </li>
          <li>
            <a href="#servicos">Serviços</a>
          </li>
          <li>
            <a href="#mission">Missão, Visão e Valores</a>
          </li>
          <li>
            <a href="#contato">Contato</a>
          </li>
        </ul>
      </nav>
    </HeaderStyle>
  );
}

export default Header;
