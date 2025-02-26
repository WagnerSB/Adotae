import { useMutation } from "@tanstack/react-query";
import { UserSignInModel } from "../models/userSignIn.model";
import { signIn } from "../api/userApi";
import { useAuthContext } from "./useAuth";

export const useSignIn = () => {
  const { dispatch } = useAuthContext()  
  return useMutation({
    mutationKey: ['signIn'],
    mutationFn: (user: UserSignInModel) => signIn(user),
    onSuccess(data) {
      dispatch({ type: "LOGIN", payload: data  })
    },
    onError(error) {
    }, 
  });
};
