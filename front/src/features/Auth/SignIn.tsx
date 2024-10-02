import React, { FormEvent, useState } from "react";
import { useSignIn } from "../../hooks/useSignIn";

const SignIn:React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const userLogin = useSignIn()
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const user = userLogin.mutate({ email, password }, {
      onSuccess() {
      console.log('user :>> ', user);
    }})
      
  };
  return (
    <form onSubmit={handleSubmit}>
      <h3>Sign in</h3>
      <label htmlFor="email">Email: </label>
      <input type="email" onChange={(e) => setEmail(e.target.value)} value={email} />
      <label htmlFor="password">Senha: </label>
      <input type="password" onChange={(e) => setPassword(e.target.value)} value={password}/>
      <button>CADASTRAR</button>
    </form>
  );
}

export default SignIn;
