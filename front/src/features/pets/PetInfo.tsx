import React from "react";
import { PetCardImage } from "./PetComponents";
import { useParams } from "react-router-dom";
import Heading from "../utils/Heading";
import styled from "styled-components";
import Typography from "../utils/Typography";

const Main = styled.div`
  display: grid;
  grid-template-columns: 40% 60%;
  grid-auto-flow: column;
  height: 100%;
  width: 100%;
  padding: 2%;
  column-gap: 3rem;
`;

export default function PetInfo() {
  const { uuid } = useParams();
  return (
    <Main>
      <div>
        <PetCardImage
          src={`${import.meta.env.VITE_BASE_URL}/uploads/pet2.jpeg`}
          alt={"ff"}
        ></PetCardImage>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "left",
          alignItems: "baseline",
          wordWrap: "break-word",
        }}
      >
        <Heading margin="small">teste</Heading>
        <Heading variant="h6" margin="none" color="secondary">
          Masculino | Grande | Castrado
        </Heading>
        <p >
          Cachorro bonito com uma bela história. Sofreu maus-tratos, foi
          resgatado, tratado e castrado. Agora, procura um lar com muito amor e
          carinho
        </p>
        <Typography color="secondary" font="primary" size="small">
          Cachorro bonito com uma bela história. Sofreu maus-tratos, foi
          resgatado, tratado e castrado. Agora, procura um lar com muito amor e
          carinho.
        </Typography>
      </div>
    </Main>
  );
}
