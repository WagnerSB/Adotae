import { createContext, useEffect, useReducer } from "react";

export const AuthContext = createContext({})

export const authReducer = (state, action) => {
  switch (action.type) {
    case "LOGIN":
      return { user: action.payload };
    case "LOGOUT":
      return { user: null };
    default:
      return state;
  }
};

export const AuthContextProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, { user: null });
async function test(){
      {       
      const user =  localStorage.getItem('user')
      if(user)
        dispatch({ type: 'LOGIN', payload: await JSON.parse(user) })
    } 
}

  useEffect(() => {
test()
   }, [])
  return (
    <AuthContext.Provider value={{ ...state, dispatch }}>
      {children}
    </AuthContext.Provider>
  );
};
