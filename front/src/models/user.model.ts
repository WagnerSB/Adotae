export interface UserModel {
  email: string;
  password: string;
  ong_name: string;
  cpf_cnpj: string;
  responsavel: string;
  cep: string;
  phone: string;
  address: string;
  website?: string;
  instagram?: string;
}

export interface OngResponse{
  name: string
  uuid: string
  token: string
}