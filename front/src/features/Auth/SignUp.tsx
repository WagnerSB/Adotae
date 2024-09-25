import React, { FormEvent, useState } from "react";

function SignUp() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const handleSubmit = (e: FormEvent) => {
      e.preventDefault();
console.log('email :>> ', email);
console.log('password :>> ', password);
      
  };
  return (
    <form onSubmit={handleSubmit}>
      <h3>Sign up</h3>
      <label htmlFor="email">Email: </label>
      <input type="email" onChange={(e) => setEmail(e.target.value)} value={email} />
      <label htmlFor="password">Senha: </label>
      <input type="password" onChange={(e) => setPassword(e.target.value)} value={password}/>
      <button>CADASTRAR</button>
    </form>
  );
}

export default SignUp;
