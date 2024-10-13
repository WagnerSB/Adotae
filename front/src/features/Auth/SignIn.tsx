import React, { FormEvent, useState } from "react";
import { useSignIn } from "../../hooks/useSignIn";
import { BackgroundModal } from "./loginElements";
import Title from "../utils/Title";
import Input from "../utils/Input";
import Button from "../utils/Button";
import Typography from "../utils/Typography";
import { useNavigate } from "react-router-dom";
import { useAuthContext } from "../../hooks/useAuth";

const SignIn:React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const {dispatch} = useAuthContext()
  const navigate = useNavigate()
  const userLogin = useSignIn()
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const user = userLogin.mutate({ email, password }, {
      onSuccess({data}) {
        navigate('/ong')
      dispatch({payload, type:"LOGIN"})
      console.log('user :>> ', user);
      },
      onError(err) {
      console.log('object :>> ', err);
    }})
      
  };
  return (
    <BackgroundModal>
      <form onSubmit={handleSubmit}>
        <Title size="medium"  >Faça seu login</Title>
        <Typography size={"small"} color="primary">E-mail</Typography>
        <Input placeholder="Digite seu e-mail" onChange={(e)=>setEmail(e.target.value)}  />
        <Typography size="paragraph" color="primary">Senha</Typography>
        <Input   placeholder="Digite sua senha" type="password" onChange={e=>setPassword(e.target.value)} />
        <Button style={{width: '100%'}}>Entrar</Button>
      </form>
    </BackgroundModal>
  );
}

export default SignIn;
