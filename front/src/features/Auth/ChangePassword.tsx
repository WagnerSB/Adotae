import React, { FormEvent, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { changePassword } from "../../api/forgotPasswordApi";
import Input from "../utils/Input";
import Button from "../utils/Button";
import Typography from "../utils/Typography";
import { InputLabel } from "../utils/InputLabel";
import Heading from "../utils/Heading";
import { BackgroundModal } from './loginElements';
import { theme } from "../utils/theme";

import styled from "styled-components";

const ErrorBox = styled.div`
  background-color: #f8d7da;
  color: #721c24;
  padding: 10px;
  margin-top: 10px;
  border: 1px solid #f5c6cb;
  border-radius: 4px;
  text-align: center;
  width: 100%;
  max-width: 240px;
`;


const ChangePassword: React.FC = () => {

  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const token = searchParams.get("token");

  const openModal = () => {
    setShowSuccessModal(true);
  };

  const closeModal = () => {
    setShowSuccessModal(false);
    navigate("/profile");
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!newPassword || !confirmPassword) {
      setError("A nova senha e a confirmação de senha são obrigatórias.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("As senhas não coincidem.");
      return;
    }



    try {
      const response = await changePassword(token , oldPassword, newPassword);

      if (response.status === 200) {
        openModal();
      }
    } catch (error) {
      setError("Ocorreu um erro ao tentar redefinir sua senha: " + error.response.data.error);
    }
  };

  return (
    <BackgroundModal>
      <form onSubmit={handleSubmit}>
        <Heading align="left" variant="h1">Alterar senha</Heading>

        <InputLabel>Senha atual:</InputLabel>
        <Input
          type="password"
          placeholder="Digite sua senha atual"
          value={oldPassword}
          onChange={(e) => setOldPassword(e.target.value)}
          autoComplete="old-password"
        />

        <InputLabel>Nova senha:</InputLabel>
        <Input
          type="password"
          placeholder="Digite sua nova senha"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          autoComplete="new-password"
        />

        <InputLabel>Confirmar senha:</InputLabel>
        <Input
          type="password"
          placeholder="Confirme sua nova senha"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          autoComplete="new-password"
        />

        {error && <ErrorBox>{error}</ErrorBox>}

        <Button style={{ width: "100%", marginTop: theme.sizes.medium }}>Confirmar</Button>
      </form>

      {showSuccessModal && (
        <div>
          <Typography variant="h2">Senha redefinida com sucesso!</Typography>
          <p>Você pode agora fazer login com sua nova senha.</p>
          <Button onClick={closeModal}>Fechar</Button>
        </div>
      )}
    </BackgroundModal>
  );
};

export default ChangePassword;
