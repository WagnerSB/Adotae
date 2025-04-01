import React, { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthContext } from "../../hooks/useAuth";
import styled from "styled-components";
import Input from "../utils/Input";
import Button from "../utils/Button";
import Typography from "../utils/Typography";
import { InputLabel } from "../utils/InputLabel";
import Heading from "../utils/Heading";
import { BackgroundModal } from './loginElements';
import { theme } from "../utils/theme";

import { forgotPassword } from "../../api/forgotPasswordApi";


// Componente SignIn de Recuperação de Senha
const SignIn: React.FC = () => {
  const [email, setEmail] = useState("");
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const navigate = useNavigate();
  const { dispatch } = useAuthContext();

  const openModal = () => {
    setShowSuccessModal(true);
  };

  const closeModal = () => {
    setShowSuccessModal(false);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    try {
        const response = await forgotPassword(email);
        setShowSuccessModal(true);

    } catch (error) {

    }
  };

  return (
    <BackgroundModal>
      <form onSubmit={handleSubmit}>
        <Heading align="left" variant="h1">Esqueci minha senha</Heading>
        <InputLabel>E-mail:</InputLabel>
        <Input
          placeholder="Digite seu e-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <Button style={{ width: "100%", marginTop: theme.sizes.medium }}>Avançar</Button>
        <br />
        <p>Enviaremos um código de verificação para seu e-mail.</p>

        {showSuccessModal && (
          <div>
            <Typography variant="h2">E-mail enviado!</Typography>
            <p>Verifique sua caixa de entrada para recuperar a senha.</p>
            <Button onClick={closeModal}>Fechar</Button>
          </div>
        )}
      </form>
    </BackgroundModal>
  );
};

export default SignIn;
