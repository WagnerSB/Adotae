import React from "react";
import {
  PetPageContainer,
  PetGrid,
} from './PetComponents';
import { useFindAllPets } from "../../hooks/usePet";
import { Pet } from "./Pet";



const PetPage: React.FC = () => {
    const {data: pets}= useFindAllPets()
      
  return (
    <PetPageContainer>
      <PetGrid>
        {pets?.map((pet) => (
            <Pet pet={pet} key={pet?._id}/>
        ))}
      </PetGrid>
    </PetPageContainer>
  );
};

export default PetPage;
