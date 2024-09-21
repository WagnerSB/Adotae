import React from "react";
import {  PetModel } from "../../models/pet.model";
import { PetCard, PetCardGender,  PetCardImage,  PetCardInfo, PetCardName } from "./PetComponents";
interface PetCardProps{
  pet: PetModel
}

export const Pet: React.FC<PetCardProps> = ({pet}) => {
  
  return (
    <PetCard>
      <PetCardImage src={`${import.meta.env.VITE_BASE_URL}/uploads/pet2.jpeg`} alt={pet.nome} />
      <PetCardInfo>
        <PetCardName>{pet?.nome}</PetCardName>
        <PetCardGender>{pet?.sexo}</PetCardGender>
      </PetCardInfo>
    </PetCard>
  );
};
