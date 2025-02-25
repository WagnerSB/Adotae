import React, { FormEvent, useState } from "react";
import { useSignIn } from "../../hooks/useSignIn";
import Input from "../utils/Input";
import Button from "../utils/Button";
import Typography from "../utils/Typography";
import { useNavigate } from "react-router-dom";
import { useAuthContext } from "../../hooks/useAuth";
import Heading from "../utils/Heading";
import { InputLabel } from "../utils/InputLabel";
import { theme } from "../utils/theme";
import { BackgroundModal } from './loginElements'

const SignIn: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { dispatch } = useAuthContext();
  const navigate = useNavigate();
  const userLogin = useSignIn();
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const user = userLogin.mutate(
      { email, password },
      {
        onSuccess: (data)=> {
          navigate(`/${data.uuid}`);
          dispatch({ payload, type: "LOGIN" });
        },
        onError(err) {
          console.log("object :>> ", err);
        },
      }
    );
  };
  return (
    <BackgroundModal>
      <form onSubmit={handleSubmit}>
      <Heading align="left" variant="h1">Faça seu login</Heading>
      <InputLabel>E-mail:</InputLabel>
      <Input
        placeholder="Digite seu e-mail"
        onChange={(e) => setEmail(e.target.value)}
      />
      <InputLabel>Senha:</InputLabel>
      <Input
        placeholder="Digite sua senha"
        type="password"
        onChange={(e) => setPassword(e.target.value)}
      />
      <Button style={{ width: "100%", marginTop: theme.sizes.medium, }} >Entrar</Button>
      
      <Button style={{ width: "100%", marginTop: theme.sizes.medium, }} >Esqueci minha senha</Button>

      <p>
        Ainda não tem login? <a href="/signup">Faça seu cadastro</a> 
      </p>

    </form>
    </BackgroundModal>
  );
};

export default SignIn;
