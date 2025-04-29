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
import Spinner from "../utils/Spinner";


// Componente SignIn de Recuperação de Senha
const SignIn: React.FC = () => {
  const [email, setEmail] = useState("");
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const openModal = () => {
    setShowSuccessModal(true);
  };

  const closeModal = () => {
    setShowSuccessModal(false);
    setErrorMessage(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await forgotPassword(email);
      setLoading(false);
      if (response.status === 200) {
        openModal();
        setErrorMessage(null);
      } else {
        setErrorMessage("Houve um erro ao enviar o e-mail. Tente novamente.");
      }

    } catch (error) {
      setLoading(false);
      setErrorMessage("Houve um erro ao enviar o e-mail. Por favor, tente novamente mais tarde.");
    }
  };

  return (
    <BackgroundModal>
      <form onSubmit={handleSubmit}>
        <Heading align="left" variant="h1" margin="xsmall">Esqueci minha senha</Heading>
        <InputLabel>E-mail:</InputLabel>
        <Input
          placeholder="Digite seu e-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        {loading && <Spinner/>}
        <Button style={{ width: "100%", marginTop: theme.sizes.medium }}>Avançar</Button>
        <br />
        {(!loading && (!showSuccessModal && !errorMessage)) &&
        <p style={{ marginTop: '1rem', marginBottom: '1rem'}}>Enviaremos um código de verificação para seu e-mail.</p>}
        

        {errorMessage && (
          <div style={{ marginTop: theme.sizes.small, maxWidth: "380px" }}>
            <Typography color = "error" size="small" >{errorMessage}</Typography>
          </div>
        )}

        {showSuccessModal && (
          <div style={{ marginTop: theme.sizes.small, maxWidth: "400px", textAlign: "center"}}>
            <Typography size="medium">E-mail enviado!</Typography>
            <p style={{ paddingTop: 15, paddingBottom: 20,}}>Verifique sua caixa de entrada para recuperar a senha.</p>
            <Button onClick={closeModal}>Fechar</Button>
          </div>
        )}
      </form>
    </BackgroundModal>
  );
};

export default SignIn;
