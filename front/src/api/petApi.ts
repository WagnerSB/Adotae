import { PetModel, SearchPetModel } from "../models/pet.model";
import api from "./axiosconfig";

const BASE_URL = import.meta.env.VITE_BASE_URL;

export async function getPetByUuid(uuid: string): Promise<PetModel> {
  const response = await api.get<PetModel>(`read/${uuid}`);
  return response.data;
};
export async function findAllPets(): Promise<PetModel[]> {
  const test = await api.get<PetModel[]>("");
  return test.data
};

// export async function createPet(pet: PetModel) {
//   const response = await api.post(`create`, pet)
//   return response
// }

export async function readPet(uuid: string): Promise<PetModel> {
  const response = await api.get(`read/${uuid}`);
  return response.data
}

export async function findAllOngPets(uuid: string, page: number): Promise<SearchPetModel> {
  const params = new URLSearchParams();
  params.append("page", String(page));

  const response = await api.get<SearchPetModel>(`${BASE_URL}petsONG/${uuid}?${params.toString()}`);
  return response.data;
}

export async function searchPets(filters: { especie?: string; sexo?: string; porte?: string; nome?: string; tags?: [string] }, page: number): Promise<SearchPetModel> {
  const params = new URLSearchParams();

  if (page) params.append("page", String(page));
  if (filters.especie) params.append("especie", filters.especie);
  if (filters.sexo) params.append("sexo", filters.sexo);
  if (filters.porte) params.append("porte", filters.porte);
  if (filters.nome) params.append("nome", filters.nome.trim());
  if (filters.tags) filters.tags?.forEach(tag => params.append("tags", tag));

  const response = await api.get<SearchPetModel>(`search?${params.toString()}`);
  return response.data;
};
