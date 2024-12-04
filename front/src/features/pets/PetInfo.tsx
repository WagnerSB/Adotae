import React, { useEffect } from "react";
import { PetCardImage } from "./PetComponents";
import { useParams } from "react-router-dom";
import Heading from "../utils/Heading";
import styled from "styled-components";
import { theme } from "../utils/theme";
import { useFindPetByUuuid } from "../../hooks/usePet";

const Main = styled.div`
  display: grid;
  grid-template-columns: 40% 60%;
  grid-auto-flow: column;
  height: 100%;
  width: 100%;
  padding: 2%;
  column-gap: 3rem;
  box-sizing: border-box;

  @media (max-width: 768px) {
    /* Adjust breakpoint as needed */
    grid-template-columns: 1fr; /* Single column */
    grid-auto-flow: row; /* Optional for clarity */
  }
`;

const StyledSimplePage = styled.div`
  background-color: ${theme.colors.onPrimaryContainer};
  width: 90%;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  align-items: left;
  justify-content: center;
  border-radius: 10px;
  box-shadow: ${(props) => theme.shadows.level1};
`;

const CustomTypography = styled.p`
  font-size: ${theme.sizes.paragraph};
  padding-right: ${theme.sizes.header};
  box-sizing: border-box;
`;

const CustomImages = styled.img`
  width: 100%;
  height: 50px;
  object-fit: cover;
`;

const OtherImages = styled.div`
  display: flex;
  gap: 0.2rem;
  box-sizing: border-box;
`;

const InfoDiv = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: left;
  align-items: baseline;
  box-sizing: content-box;

  @media (max-width: 768px) {
    margin-top: 2rem;
  }
`;
// function capitalize(s: string){
//   if (typeof str !== 'string') {
//     return ''; // Retorna uma string vazia se o argumento não for uma string
//   }
//   return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
// }

export default function PetInfo() {
  const { uuid } = useParams();

  const pet = useFindPetByUuuid(String(uuid));

  return (
    <StyledSimplePage>
      <Main>
        <div style={{ boxSizing: "border-box" }}>
          
          <PetCardImage
            src={
              (
                pet.data?.fotos && pet.data?.fotos.length > 0
            ? pet.data?.fotos[0]: "https://ih1.redbubble.net/image.4905811447.8675/flat,750x,075,f-pad,750x1000,f8f8f8.jpg")
            }
            alt={"ff"}
          ></PetCardImage>
          <OtherImages>
          {
            pet.data?.fotos && pet.data?.fotos.length > 1
            ? 
            pet.data?.fotos.slice(1).map(foto=><CustomImages
              src={foto}
              alt={"ff"}
            >
            </CustomImages>)
              :
              <CustomImages
              src={"https://ih1.redbubble.net/image.4905811447.8675/flat,750x,075,f-pad,750x1000,f8f8f8.jpg"}
              alt={"Imagem não encontrada"}
            ></CustomImages>
            
          }
          </OtherImages>
          
          {/* <PetCardImage
            src={`${import.meta.env.VITE_BASE_URL}/uploads/pet2.jpeg`}
            alt={"ff"}
          ></PetCardImage> */}
          {/* <OtherImages>
            <CustomImages
              src={`${import.meta.env.VITE_BASE_URL}/uploads/pet2.jpeg`}
              alt={"ff"}
            ></CustomImages>
            <CustomImages
              src={`${import.meta.env.VITE_BASE_URL}/uploads/pet2.jpeg`}
              alt={"ff"}
            ></CustomImages>{" "}
            <CustomImages
              src={`${import.meta.env.VITE_BASE_URL}/uploads/pet2.jpeg`}
              alt={"ff"}
            ></CustomImages>
          </OtherImages> */}
        </div>
        <InfoDiv>
          <Heading color="primary" margin="none">
            {pet.data?.nome}
          </Heading>
          <Heading variant="h6" color="secondary" margin="none">
            {pet.data?.porte +
              " | " +
              pet.data?.sexo +
              " | " +
              pet.data?.especie}
          </Heading>
          <Heading variant="h6" color="primary">
            História de {pet.data?.nome}
          </Heading>
          <CustomTypography>{pet.data?.descricao}</CustomTypography>
        </InfoDiv>
      </Main>
    </StyledSimplePage>
  );
}
