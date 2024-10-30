import { useQuery } from "@tanstack/react-query";
import { findAllOngPets, findAllPets, getPetByUuid, readPet } from "../api/petApi";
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

export const useFindPetsByOng = (uuid: string) => {
  return useQuery<PetModel[]>({
    queryKey: ["petsOng"],
    queryFn: ()=> findAllOngPets(uuid)   });
};

export const useReadPetByUuid = (uuid: string) => {
  return useQuery<PetModel>({
    queryKey: ["read-pet"],
    queryFn: () => readPet(uuid)
  })
}
