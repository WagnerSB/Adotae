import React, { FormEvent, useState } from "react";
import Input from "../utils/Input";
import Button from "../utils/Button";
import Heading from "../utils/Heading";
import { InputLabel } from "../utils/InputLabel";
import { theme } from "../utils/theme";
import styled from "styled-components";

import { UserModel } from "../../models/user.model";
import { signUp } from "../../api/userApi";

const BackgroundModal = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  background-color: ${theme.colors.onPrimaryContainer};
  padding: 2% 10%;
`;

const FormGrid = styled.form`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: repeat(4, auto);
  gap: ${theme.sizes.medium};
  width: 100%;
  max-width: 800px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const FullWidth = styled.div`
  grid-column: span 3;
  display: flex;
  justify-content: center;
  width: 100%;

  @media (max-width: 768px) {
    grid-column: span 1;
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

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    const requiredFields = ["nomeONG", "cnpj", "nomeResponsavel", "cep", "endereco", "telefone", "email", "senha", "confirmarSenha"];
    for (const field of requiredFields) {
      if (!formData[field as keyof typeof formData].trim()) {
        alert(`O campo "${field}" é obrigatório!`);
        return false;
      }
    }

    if (formData.senha !== formData.confirmarSenha) {
      alert("As senhas não conferem");
      return false;
    }

    return true;
  };


  const handleSubmit = (e: FormEvent) => {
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

    signUp(user).then((response) => {console.log(response)});
  };

  return (
    <BackgroundModal>
      <Heading align="center" variant="h1">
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
          <Input name="email" placeholder="Digite seu e-mail" onChange={handleChange} />
        </div>
        <div>
          <InputLabel>Senha:</InputLabel>
          <Input name="senha" type="password" placeholder="Crie sua senha" onChange={handleChange} />
        </div>
        <div>
          <InputLabel>Confirme a Senha:</InputLabel>
          <Input name="confirmarSenha" type="password" placeholder="Digite sua senha" onChange={handleChange} />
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
          <Button style={{ width: "100%", marginTop: theme.sizes.medium }}>
            Criar conta
          </Button>
          <p>*Novos cadastros passam por uma validação. Entraremos em contato.</p>
        </div>
      </FormGrid>
    </BackgroundModal>
  );
}

export default SignUp;
