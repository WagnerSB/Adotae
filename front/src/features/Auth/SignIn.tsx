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
import { BackgroundModal } from './loginElements';
import styled from "styled-components";

const ErrorBox = styled.div`
  background-color: #f8d7da;
  color: #721c24;
  padding: 10px;
  margin-top: 10px;
  border: 1px solid #f5c6cb;
  border-radius: 4px;
`;

const SignIn: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const { dispatch } = useAuthContext();
  const navigate = useNavigate();
  const userLogin = useSignIn();

  const handleForgotPassword = async () => {
    navigate('/reset');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    userLogin.mutate(
      { email, password },
      {
        onSuccess: (data) => {
          if (data && data.uuid) {
            navigate(`/`);
            dispatch({ type: "LOGIN", payload: data });
          } else {
            setErrorMessage("Unexpected response from server");
          }
        },
        onError: (error) => {
          const err = error as { response?: {status: number}}
          if (err.response && err.response.status === 401) {
            setErrorMessage("Usuário ou senha incorretos");
          } else if (err.response && err.response.status === 403) {
            setErrorMessage("ONG com aprovação pendente");
          } else {
            setErrorMessage("Um erro inesperado ocorreu, tente novamente mais tarde");
          }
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
          autoComplete="email"
        />
        <InputLabel>Senha:</InputLabel>
        <Input
          placeholder="Digite sua senha"
          type="password"
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
        />
        {errorMessage && <ErrorBox>{errorMessage}</ErrorBox>}
        <Button style={{ width: "100%", marginTop: theme.sizes.medium }}>Entrar</Button>
        <Button variant="outlined" style={{ width: "100%", marginTop: theme.sizes.medium, marginBottom: theme.sizes.small, }} 
        onClick={handleForgotPassword}>Esqueci minha senha</Button>
          <p style={{paddingTop: 10}}>
            Ainda não tem login? <u><b><a href="/signup">Faça seu cadastro!</a></b></u>
          </p>
      </form>
    </BackgroundModal>
  );
};

export default SignIn;