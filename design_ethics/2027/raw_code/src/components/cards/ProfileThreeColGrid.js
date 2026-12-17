import React from "react";
import tw from "twin.macro";
import styled from "styled-components";
import { css } from "styled-components/macro";
import { Container, ContentWithPaddingXl } from "components/misc/Layouts.js";
import {
  SectionHeading,
  Subheading as SubheadingBase,
} from "components/misc/Headings";
import { SectionDescription } from "components/misc/Typography";
import patricia from "images/patricia-alves-oliveira-portrait.jpg";
import serena from "images/serena-booth-portrait.jpg";
import vicky from "images/vicky-charisi-portrait.jpg";
import demetra from "images/demetra-brady-portrait.jpeg";

const HeadingContainer = tw.div``;
const Heading = tw(SectionHeading)``;
const Description = tw(SectionDescription)`mx-auto text-center`;

const Cards = tw.div`flex flex-wrap flex-row justify-center sm:max-w-2xl lg:max-w-5xl mx-auto`;
const Card = tw.div`mt-24 w-full sm:w-1/2 lg:w-1/3 flex flex-col items-center text-center`;
const CardImage = styled.div`
  ${(props) => css`
    background-image: url("${props.imageSrc}");
  `}
  ${tw`w-64 h-64 bg-contain bg-center rounded`}
`;
const CardContent = styled.div`
  ${tw`flex flex-col items-center mt-6`}
  .position {
    ${tw`mb-4 uppercase font-bold tracking-widest text-xs text-primary-500`}
  }
  .name {
    ${tw`mb-4 text-xl font-medium text-gray-900`}
  }
  .title {
    ${tw`mt-2 text-lg font-bold text-primary-700`}
  }
  .description {
    ${tw`font-medium text-gray-600 text-justify mx-6`}
  }
  .description a {
    ${tw`block text-center`}
  }
`;

export default ({
  heading = "Panel",
  description = "The panel will bring together practitioners across academia, industry and policymaking. Further panellists will be announced.",
  cards = [
    {
      imageSrc: patricia,
      name: "Prof. Patrícia Alves-Oliveira",
      position: "University of Michigan, USA",
      description: (
        <>
          Patrícia Alves-Oliveira is an Assistant Professor at the University of
          Michigan and a member of the Advisory Board at Meta. She leads the
          Robot Studio, a research lab dedicated to advancing human health
          augmentation through embodied social intelligence, focusing on
          designing robots that understand and support human preferences,
          particularly in healthcare. Her work bridges human-centered robot
          design, embodied AI systems, and real-world evaluation, as she
          develops novel robotic hardware and context-agnostic algorithms, while
          studying how robots can integrate into everyday life in socially
          intelligent ways.
          <br />
          <a
            href="https://patricialvesoliveira.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Website
          </a>
        </>
      ),
    },
    {
      imageSrc: serena,
      name: "Prof. Serena Booth",
      position: "Brown University, USA",
      description: (
        <>
          Serena Booth is an Assistant Professor at Brown University. She
          studies how humans provide specifications to AI systems and robots,
          and how to assess the consequences of the design choices therein. She
          also studies the governance of AI and robots, and has previously
          served as an AI Policy Advisor in the United States Senate.
          <br />
          <a
            href="https://giraffe.cs.brown.edu"
            target="_blank"
            rel="noopener noreferrer"
          >
            Website
          </a>
        </>
      ),
    },
    {
      imageSrc: vicky,
      name: "Dr. Vicky Charisi",
      position: "Singapore-MIT Alliance, Singapore",
      description: (
        <>
          Dr. Vicky Charisi is a Research Scientist at the Singapore-MIT
          Alliance for Research and Technology focusing on human-robot
          interaction and a Research Fellow at Harvard Bekrman Klein Centre for
          Internet and Society. She serves on the advisory board for the UN
          Centre for AI and robotics. She has a significant policy background
          via past work at the European Commission and ethics in HRI based on
          her work at the Honda Research Institute, Japan.
          <br />
          <a
            href="https://m3s.mit.edu/our-team/vasiliki-charisi"
            target="_blank"
            rel="noopener noreferrer"
          >
            Website
          </a>
        </>
      ),
    },
    {
      imageSrc: demetra,
      name: "Demetra Brady",
      position: "Google DeepMind, UK",
      description: (
        <>
          Demetra Brady is a Research Strategist in Responsibility and Safety at
          Google DeepMind specialising in physical AI. Her research focuses on
          identifying and mitigating emerging risks in frontier models deployed
          in embodied systems or real-world environments. Demetra is an active
          member of the physical AI research community and has co-organised
          conference workshops on responsible robotics foundation models at
          CoRL/Humanoids 2025 and IEEE RO-MAN 2026
          <br />
          <a
            href=" https://www.linkedin.com/in/demetrabrady/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </>
      ),
    },
  ],
}) => {
  return (
    <Container id="invited">
      <ContentWithPaddingXl>
        <HeadingContainer>
          {heading && <Heading>{heading}</Heading>}
          {description && <Description>{description}</Description>}
        </HeadingContainer>
        <Cards>
          {cards.map((card, index) => (
            <Card key={index}>
              {card.imageSrc && <CardImage imageSrc={card.imageSrc} />}
              <CardContent>
                <span className="name">{card.name}</span>
                <span className="position">{card.position}</span>
                <span className="description">{card.description}</span>
                <span className="title">{card.title}</span>
              </CardContent>
            </Card>
          ))}
        </Cards>
      </ContentWithPaddingXl>
    </Container>
  );
};
