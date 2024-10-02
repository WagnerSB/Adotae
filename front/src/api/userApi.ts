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
        localStorage.setItem("token", token)
        localStorage.setItem("email", user.email);
        return {email: user.email, token};
    } catch (err) {
        console.log('err :>> ', err);
        
    }
    
}

