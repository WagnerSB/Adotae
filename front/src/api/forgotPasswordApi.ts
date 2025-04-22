import { OngResponse, UserModel } from "../models/user.model";
import { UserSignInModel } from "../models/userSignIn.model";
import api from "./axiosconfig";

export async function forgotPassword(email: string) {
        return await api.post(`password_forgot`, {email:email});
    }

export async function resetPassword(email: string, token: string, new_password: string) {
        return await api.post(`password_reset`, {email, new_password, reset_token:token});
    }

export async function changePassword(user: UserModel, old_password: string, new_password: string) {
        return await api.post(`change_password`, {user, old_password, new_password});
    }