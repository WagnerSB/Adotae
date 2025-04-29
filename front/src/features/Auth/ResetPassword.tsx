import React, { FormEvent, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { resetPassword } from "../../api/forgotPasswordApi";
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

  const openModal = () => {
    setShowSuccessModal(true);
  };

  const closeModal = () => {
    setShowSuccessModal(false);
    navigate("/signin"); // Redireciona o usuário para a página de login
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
      //const response = await resetPassword(email || "", token || "", newPassword);
      const response = { status: 200 }

      if (response.status === 200) {
        openModal();
      }
    } catch (error) {
      setError("Ocorreu um erro ao tentar redefinir sua senha.");
    }
  };

  return (
    <BackgroundModal style={{ flexDirection: 'column' }}>
      <form onSubmit={handleSubmit}>
        <Heading align="left" variant="h1">Redefinir Senha</Heading>

        <InputLabel>Nova Senha:</InputLabel>
        <Input
          type="password"
          placeholder="Digite sua nova senha"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          autoComplete="new-password"
        />

        <InputLabel>Confirmar Senha:</InputLabel>
        <Input
          type="password"
          placeholder="Confirme sua nova senha"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          autoComplete="new-password"
        />

        {error && <Typography size="small">{error}</Typography>}

        <Button style={{ width: "100%", marginTop: theme.sizes.medium }}>Confirmar</Button>
      </form>

      {showSuccessModal && (
        <div style={{ paddingTop: 20 }}>
          <Typography variant="h4">Senha redefinida com sucesso!</Typography>
          <p style={{ paddingTop: 20, paddingBottom: 20 }}>Você pode agora fazer login com sua nova senha.</p>
          <Button onClick={closeModal}>Fechar</Button>
        </div>
      )}
    </BackgroundModal>
  );
};

export default ResetPassword;
