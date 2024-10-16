import { useQuery } from "@tanstack/react-query";
import { findAllPets, getPetByUuid } from "../api/petApi";
import { PetModel } from "../models/pet.model";

export const useFindPetByUuuid = (uuid: string) => {
  return useQuery({
    queryKey: ["pet"],
    queryFn: () => getPetByUuid(uuid),
  });
};

export const useFindAllPets = () => {
return useQuery<PetModel[]>({
    queryKey: ["pets"],
    queryFn: findAllPets,
  });
};

export const useFindPetsByOng = (ongId: string) => {
  return useQuery<PetModel[]>({
    queryKey: ["pets", ongId],
    queryFn: async () => {
      const pets = await findAllPets(); // Busca todos os pets
      return pets.filter((pet) => pet.ONG === ongId); // Filtra os pets pela ONG
    },
  });
};
