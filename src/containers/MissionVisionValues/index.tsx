import {
  Container,
  MVVCard,
  MVVContent,
  MVVGrid,
  MVVIcon,
  MVVTitle,
  Section,
  SectionTitle,
  ValueLine,
} from "./styles";

import { GoGoal } from "react-icons/go";
import { LiaEyeSolid } from "react-icons/lia";
import { IoDiamondOutline } from "react-icons/io5";

function MissionVisionValues() {
  const mvvData = [
    {
      icon: <GoGoal />,
      title: "Missão",
      content:
        "Garantir soluções técnicas com excelência e responsabilidade, promovendo a segurança, a conformidade legal e a tranquilidade dos nossos clientes por meio de serviços especializados em engenharia mecânica.",
    },
    {
      icon: <LiaEyeSolid />,
      title: "Visão",
      content:
        "Ser referência nacional em engenharia mecânica voltada à segurança e regularização técnica, reconhecida pela inovação, ética e confiabilidade dos nossos serviços até 2030.",
    },
    {
      icon: <IoDiamondOutline />,
      title: "Valores",
      content: [
        "Responsabilidade Técnica – Seriedade e ética em cada serviço prestado.",
        "Segurança em Primeiro Lugar – A prevenção de riscos é nossa prioridade.",
      ],
    },
  ];

  return (
    <Section id="mission">
      <Container>
        <SectionTitle>Missão, Visão e Valores</SectionTitle>

        <MVVGrid>
          {mvvData.map((item, index) => (
            <MVVCard key={index}>
              <MVVIcon>{item.icon}</MVVIcon>
              <MVVTitle>{item.title}</MVVTitle>
              <MVVContent>
                {Array.isArray(item.content) ? (
                  <>
                    {item.content.map((line, i) => (
                      <ValueLine key={i}>{line}</ValueLine>
                    ))}
                  </>
                ) : (
                  item.content
                )}
              </MVVContent>
            </MVVCard>
          ))}
        </MVVGrid>
      </Container>
    </Section>
  );
}

export default MissionVisionValues;
