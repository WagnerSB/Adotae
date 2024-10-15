import api from "./axiosconfig";

export async function getOngByUuid(uuid:string) {
    const response = await api.get(uuid);
    return response.data;
}