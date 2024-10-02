import { useQuery } from "@tanstack/react-query";
import { signUp } from "../api/petApi";
import { UserModel } from "../models/user.model";

export const useSignUp = (user: UserModel) => {
    return useQuery({
      queryKey: ["user"],
      queryFn: () => signUp(user),
    });
}