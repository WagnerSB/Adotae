import React from "react";
import { PetModel } from "../../models/pet.model";
import {
  PetCard,
  PetCardGender,
  PetCardImage,
  PetCardInfo,
  PetCardName,
} from "./PetComponents";
import { capitalizeWords } from './PetInfo';
import { PencilIcon } from "@heroicons/react/24/outline";
import styled from "styled-components";
import { theme } from "../utils/theme";
import { useNavigate } from "react-router-dom";

interface PetCardProps {
  pet: PetModel;
  editable?: boolean;
}

const Icon = styled(PencilIcon)`
  cursor: pointer;
  height: 1.5rem;
  width: 1.5rem;
  padding: 0.3rem;
  color: ${theme.colors.onSurfaceVariant};
  background-color: ${theme.colors.onPrimaryContainer};
  position: absolute;
  top: 10px;
  right: 10px;
  border: ${theme.borders.rounded};
  box-shadow: ${theme.shadows.level1};
`;

export const Pet: React.FC<PetCardProps> = ({ pet, editable = false }) => {
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`../${pet._id}/pet`);
  };

  const handleEditClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigate(`${pet._id}/pet`);
  };

  return (
    <PetCard onClick={handleCardClick}>
      <PetCardImage
        src={
          pet.fotos && pet.fotos.length > 0 && pet.fotos[0] != null
            ? `${pet.fotos[0]}`
            : "https://ih1.redbubble.net/image.4905811447.8675/flat,750x,075,f-pad,750x1000,f8f8f8.jpg"
        }
        alt={pet.nome}
      />
      {editable && <Icon onClick={handleEditClick} />}
      <PetCardInfo>
        <PetCardName>{capitalizeWords(pet?.nome)}</PetCardName>
        <PetCardGender>{capitalizeWords(pet?.sexo)}</PetCardGender>
      </PetCardInfo>
    </PetCard>
  );
};