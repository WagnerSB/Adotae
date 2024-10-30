import { PetModel } from "../models/pet.model";
import api from "./axiosconfig";

export async function getPetByUuid(uuid: string): Promise<PetModel>{
  const response = await api.get<PetModel>(`read/${uuid}`);
  return response.data;
};
export async function findAllPets(): Promise<PetModel[]> {
  const test = await api.get<PetModel[]>("");
  console.log(test)
  return test.data
};

export async function createPet(pet) {
  const response = await api.post(`create`, pet)
  return response
}

export async function readPet(uuid: string):Promise<PetModel> {
  const response = await api.get(`read/${uuid}`);
  return response.data
}

export async function findAllOngPets(uuid: string): Promise<PetModel[]> {
  console.log('test', uuid)
  const test = await api.get<PetModel[]>(`http://localhost:3000/petsONG/${uuid}`);
  console.log(test)
  return test.data
};


