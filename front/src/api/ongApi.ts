import { UserModel } from "../models/user.model";
import api from "./axiosconfig";

const BASE_URL = import.meta.env.VITE_BASE_URL;

export async function getOngByUuid(uuid: string) {
  const response = await api.get(uuid);
  return response.data;
}

export async function getUnverifiedOngs(): Promise<UserModel | undefined> {

  try {
    const response = await api.get(`${BASE_URL}/get_ongs_unverified/`);
    return response.data;
  } catch (err) {
    console.error("Erro ao bsucar ONGs não verificadas: ", err);
    throw err;
  }

}

export async function verifyOng(uuid: string): Promise<UserModel | undefined> {
  try {
    const response = await api.put(`${BASE_URL}/verify_ong/${uuid}`);
    return response.data;
  } catch (err) {
    console.error("Erro ao verificar ONG: ", err);
    throw err;
  }
}

export async function disapproveOng(uuid: string): Promise<UserModel | undefined> {
  try {
    const response = await api.delete(`${BASE_URL}/disapprove_ong/${uuid}`);
    return response.data;
  } catch (err) {
    console.error("Erro ao excluir ONG: ", err);
    throw err;
  }
}