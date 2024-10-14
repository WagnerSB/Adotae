import React from "react";
import {  PetModel } from "../../models/pet.model";
import { PetCard, PetCardGender,  PetCardImage,  PetCardInfo, PetCardName } from "./PetComponents";
interface PetCardProps{
  pet: PetModel
}

export const Pet: React.FC<PetCardProps> = ({pet}) => {
  
  return (
    <PetCard>
      <PetCardImage src={pet.fotos && pet.fotos.length > 0 ? `data:image/jpeg;base64,${pet.fotos[0]}` : 'https://ih1.redbubble.net/image.4905811447.8675/flat,750x,075,f-pad,750x1000,f8f8f8.jpg'}
      alt={pet.nome} />
      <PetCardInfo>
        <PetCardName>{pet?.nome}</PetCardName>
        <PetCardGender>{pet?.sexo}</PetCardGender>
      </PetCardInfo>
    </PetCard>
  );
};
