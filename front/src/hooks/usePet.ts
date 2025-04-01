import { useQuery } from "@tanstack/react-query";
import { findAllOngPets, findAllPets, getPetByUuid, readPet, searchPets } from "../api/petApi";
import { PetModel, SearchPetModel } from "../models/pet.model";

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

export const useFindPetsByOng = (uuid: string, page: number) => {
  return useQuery<SearchPetModel>({
    queryKey: ["petsOng", uuid, page],
    queryFn: () => findAllOngPets(uuid, page),
  });
};

export const useReadPetByUuid = (uuid: string) => {
  return useQuery<PetModel>({
    queryKey: ["read-pet"],
    queryFn: () => readPet(uuid)
  })
};

export const useSearchPets = (filters: { especie?: string; sexo?: string; porte?: string; nome?: string; tags?: [string] }, page : number) => {
  return useQuery<SearchPetModel>({
    queryKey: ["search-pets", filters, page],
    queryFn: () => (searchPets(filters, page)),
  });
};