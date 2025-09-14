import {
  ContactContainer,
  ContactInfo,
  ContactItem,
  ContactIcon,
  ContactDetails,
  ContactStyle,
} from "./styles";
import { FaWhatsapp, FaInstagram } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";

function Contact() {
  const whatsappNumber = "5511960652005";
  const whatsappMessage = encodeURIComponent(
    "Olá! Gostaria de solicitar um orçamento."
  );
  const email = "contato@mz6engenharia.com.br";
  const instagram = "mz6engenharia";

  return (
    <ContactStyle id="contato">
      <div className="container">
        <h2 className="section-title">Entre em Contato</h2>
        <ContactContainer>
          <div className="contact-form" style={{ textAlign: "center" }}>
            <h3 style={{ marginBottom: "2rem", color: "#0d131a" }}>
              Solicite um Orçamento pelo WhatsApp
            </h3>
            <a
              href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="submit-btn"
              style={{
                display: "flex",
                padding: "1rem 2rem",
                backgroundColor: "#25D366",
                color: "#fff",
                borderRadius: "8px",
                textDecoration: "none",
                fontWeight: "bold",
                alignItems: "center",
                gap: "10px",
                justifyContent: "center",
              }}
            >
              <FaWhatsapp style={{ fontSize: 30 }} />
              Enviar Mensagem
            </a>
          </div>
          <ContactInfo>
            <ContactItem>
              <ContactIcon>
                <MdOutlineEmail />
              </ContactIcon>
              <ContactDetails>
                <h4>E-mail</h4>
                <a href={"mailto:" + email} style={{ color: "#000" }}>
                  <p>{email}</p>
                </a>
              </ContactDetails>
            </ContactItem>
            <ContactItem>
              <ContactIcon>
                <FaInstagram />
              </ContactIcon>
              <ContactDetails>
                <h4>Instagram</h4>
                <a
                  href={"https://instagram.com/" + instagram}
                  target="_blank"
                  style={{ color: "#000" }}
                >
                  <p>@{instagram}</p>
                </a>
              </ContactDetails>
            </ContactItem>
          </ContactInfo>
        </ContactContainer>
      </div>
    </ContactStyle>
  );
}

export default Contact;
