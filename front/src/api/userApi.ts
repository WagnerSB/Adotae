import { UserModel } from "../models/user.model";
import { UserSignInModel } from "../models/userSignIn.model";
import api from "./axiosconfig";

export async function signUp(user: UserModel) {
  const response = await api.post(`register`, user);
  return response;
}

export async function signIn(user: UserSignInModel) {
    
    try {
        
        const res = await api.post(`login`, user);
        const token = res.data.token
        const uuid = res.data['uuid']
        localStorage.setItem('user', JSON.stringify({user:user.email, token, uuid}))
       
        return {email: user.email, token};
    } catch (err) {
        console.log('err :>> ', err);
        
    }
    
}

