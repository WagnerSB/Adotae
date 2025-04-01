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
  const [errorMessage, setErrorMessage] = useState("");
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const openModal = () => {
    setShowSuccessModal(true);
  };

  const closeModal = () => {
    setShowSuccessModal(false);
  };

  const { dispatch } = useAuthContext();
  const navigate = useNavigate();


  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
 
    try {
      const result = await signUp(user);
      setShowSuccessModal(true);

    } catch (error) {
      // console.dir(error);
      setErrorMessage("Tente novamente.");
    }
  };

  return (
    <BackgroundModal>
      <form onSubmit={handleSubmit}>
        <Heading align="left" variant="h1">Esqueci minha senha</Heading>
        <InputLabel>E-mail:</InputLabel>
        <Input
          placeholder="Digite seu e-mail"
          onChange={(e) => setEmail(e.target.value)}
        />
        {errorMessage && <ErrorBox>{errorMessage}</ErrorBox>}
        <Button style={{ width: "100%", marginTop: theme.sizes.medium }}>Avançar</Button>
        <br></br><p>Enviaremos um código de verificação para seu email.</p>
      </form>
    </BackgroundModal>
  );
};

export default SignIn;