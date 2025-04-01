import React, { FormEvent, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { resetPassword } from "../../api/forgotPasswordApi"; // Supondo que você tenha uma função de API
import styled from "styled-components";
import Input from "../utils/Input";
import Button from "../utils/Button";
import Typography from "../utils/Typography";
import { InputLabel } from "../utils/InputLabel";
import Heading from "../utils/Heading";
import { BackgroundModal } from './loginElements';
import { theme } from "../utils/theme";

const ResetPassword: React.FC = () => {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const token = searchParams.get("token");
  const email = searchParams.get("email");

  // Função para abrir o modal de sucesso
  const openModal = () => {
    setShowSuccessModal(true);
  };

  const closeModal = () => {
    setShowSuccessModal(false);
    navigate("/login"); // Redireciona o usuário para a página de login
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
      // Supondo que a função resetPassword envie a requisição para o servidor
      const response = await resetPassword(email, token, newPassword);

      // Caso a senha seja redefinida com sucesso, mostramos o modal
      if (response.status === 200) {
        openModal();
      }
    } catch (error) {
      setError("Ocorreu um erro ao tentar redefinir sua senha.");
    }
  };

  return (
    <BackgroundModal>
      <form onSubmit={handleSubmit}>
        <Heading align="left" variant="h1">Redefinir Senha</Heading>

        <InputLabel>Nova Senha:</InputLabel>
        <Input
          type="password"
          placeholder="Digite sua nova senha"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />

        <InputLabel>Confirmar Senha:</InputLabel>
        <Input
          type="password"
          placeholder="Confirme sua nova senha"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />

        {error && <Typography variant="error">{error}</Typography>}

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

export default ResetPassword;
