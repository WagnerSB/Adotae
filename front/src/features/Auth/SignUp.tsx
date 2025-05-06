import React, { FormEvent, useState } from "react";
import Input from "../utils/Input";
import Button from "../utils/Button";
import Heading from "../utils/Heading";
import { InputLabel } from "../utils/InputLabel";
import { theme } from "../utils/theme";
import styled from "styled-components";
import { UserModel } from "../../models/user.model";
import { signUp } from "../../api/userApi";

import SignUpModal from "./SignUpSuccess";

const BackgroundModal = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  background-color: ${theme.colors.onPrimaryContainer};
  padding-top: 2%;
  padding-bottom: 4%;
  padding-left: 3%;
  padding-right: 3%;

`;

const FormGrid = styled.form`
  display: grid;
  grid-template-columns: repeat(3, 300px);
  grid-template-rows: repeat(4, 80px);
  gap: 25px;
  width: 100%;
  max-width: 1100px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 5px;

  }
`;

const ErrorBox = styled.div`
  background-color: #f8d7da;
  color: #721c24;
  padding: 10px;
  margin-top: 10px;
  border: 1px solid #f5c6cb;
  border-radius: 4px;
  text-align: center;
`;

const ButtonConfirmacao = styled(Button)`	
  width: 100%;
  margin-top: 45px;
  @media (max-width: 768px) {
    margin-top: 5px;
  }
`;

function SignUp() {
  const [formData, setFormData] = useState({
    nomeONG: "",
    cnpj: "",
    nomeResponsavel: "",
    cep: "",
    endereco: "",
    telefone: "",
    email: "",
    senha: "",
    confirmarSenha: "",
    website: "",
    instagram: "",
  });

  const [errorMessage, setErrorMessage] = useState("");

  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const openModal = () => {
    setShowSuccessModal(true);
  };

  const closeModal = () => {
    setShowSuccessModal(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    setErrorMessage("");
    const requiredFields = ["nomeONG", "cnpj", "nomeResponsavel", "cep", "endereco", "telefone", "email", "senha", "confirmarSenha"];
    const fieldNames = ["Nome da ONG", "CNPJ", "Nome do Responsável", "CEP", "Endereço", "Telefone para contato", "Email", "Senha", "Confirme a Senha"];

    for (let i = 0; i < requiredFields.length; i++) {
      const field = requiredFields[i];
      if (!formData[field as keyof typeof formData].trim()) {
        setErrorMessage(`O campo "${fieldNames[i]}" é obrigatório!`);
        return false;
      }
    }


    if (formData.senha !== formData.confirmarSenha) {
      setErrorMessage("As senhas não conferem");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validateForm()) {
      return;
    }

    const user: UserModel = {
      ong_name: formData.nomeONG,
      cnpj: formData.cnpj,
      responsavel: formData.nomeResponsavel,
      cep: formData.cep,
      address: formData.endereco,
      phone: formData.telefone,
      email: formData.email,
      password: formData.senha,
      website: formData.website,
      instagram: formData.instagram,
    };

    try {
      const result = await signUp(user);
      setShowSuccessModal(true);

    } catch (err) {
      const error = err as { response?: { data?: { error: string } } }
      if (error.response && error.response.data) {
        setErrorMessage(error.response.data.error + ". Tente novamente.");
      }
    }
  };

  return (
    <BackgroundModal>
      <Heading align="center" variant="h1" margin="small">
        Ainda não tem login? Cadastre-se!*
      </Heading>
      <FormGrid onSubmit={handleSubmit}>
        <div>
          <InputLabel>Nome da ONG:</InputLabel>
          <Input name="nomeONG" placeholder="Digite o nome da ONG" onChange={handleChange} />
        </div>
        <div>
          <InputLabel>CNPJ:</InputLabel>
          <Input name="cnpj" placeholder="99.999.999/0001-99" onChange={handleChange} />
        </div>
        <div>
          <InputLabel>Nome do Responsável:</InputLabel>
          <Input name="nomeResponsavel" placeholder="Digite o nome do responsável" onChange={handleChange} />
        </div>
        <div>
          <InputLabel>CEP:</InputLabel>
          <Input name="cep" placeholder="99999-999" onChange={handleChange} />
        </div>
        <div>
          <InputLabel>Endereço:</InputLabel>
          <Input name="endereco" placeholder="Digite o endereço da ONG" onChange={handleChange} />
        </div>
        <div>
          <InputLabel>Telefone para contato:</InputLabel>
          <Input name="telefone" placeholder="(99) 99999-9999" onChange={handleChange} />
        </div>
        <div>
          <InputLabel>Email:</InputLabel>
          <Input name="email" placeholder="Digite seu e-mail" onChange={handleChange} autoComplete="email" />
        </div>
        <div>
          <InputLabel>Senha:</InputLabel>
          <Input name="senha" type="password" placeholder="Crie sua senha" onChange={handleChange} autoComplete="new-password" />
        </div>
        <div>
          <InputLabel>Confirme a Senha:</InputLabel>
          <Input name="confirmarSenha" type="password" placeholder="Digite sua senha" onChange={handleChange} autoComplete="new-password" />
        </div>
        <div>
          <InputLabel>Website:</InputLabel>
          <Input name="website" placeholder="Digite a URL (caso possua)" onChange={handleChange} />
        </div>
        <div>
          <InputLabel>Instagram:</InputLabel>
          <Input name="instagram" placeholder="Digite o username (caso possua)" onChange={handleChange} />
        </div>

        <div>
          <ButtonConfirmacao>
            Criar conta
          </ButtonConfirmacao>
          <p style={{ fontSize: '12px', marginTop:"10px"}}>
            *Novos cadastros passam por uma validação. Entraremos em contato.
          </p>

          {/* Exibir a mensagem de erro se existir */}
          {errorMessage && <ErrorBox>{errorMessage}</ErrorBox>}
          {showSuccessModal && (<SignUpModal show={showSuccessModal} onClose={closeModal}></SignUpModal>)}
        </div>
      </FormGrid>
    </BackgroundModal>
  );
}

export default SignUp;
