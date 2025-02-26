import { OngResponse, UserModel } from "../models/user.model";
import { UserSignInModel } from "../models/userSignIn.model";
import api from "./axiosconfig";

export async function signUp(user: UserModel) {
  const response = await api.post(`register`, user);
  return response;
}

export async function signIn(user: UserSignInModel): Promise<OngResponse| undefined> {
    
    try {        
        const res = await api.post(`login`, user);
        const token = res.data.token
        const uuid = res.data.uuid
        const name = res.data.name
        localStorage.setItem('user', JSON.stringify({name: name, token, uuid}))
       
        return {name, uuid, token};
    } catch (err) {
        console.error("SignIn Error: ", err);
        throw err;
    }
    
}

