import React, { useEffect, useState, FormEvent } from "react";
import styled from "styled-components";
import Input from "../utils/Input";
import Button from "../utils/Button";
import Heading from "../utils/Heading";
import { InputLabel } from "../utils/InputLabel";
import { theme } from "../utils/theme";
import { useNavigate } from "react-router-dom";

const BackgroundModal = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  background-color: ${theme.colors.onPrimaryContainer};
  padding: 2% 3% 4% 3%;
`;

const FormGrid = styled.form`
  display: grid;
  grid-template-columns: repeat(3, 300px);
  grid-template-rows: repeat(3, 80px);
  gap: 25px;
  width: 100%;
  max-width: 1100px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 5px;
  }
`;

const ButtonConfirmacao = styled(Button)`
  width: 100%;
  margin-top: 45px;
  @media (max-width: 768px) {
    margin-top: 5px;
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

function EditProfile() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nomeONG: "",
    nomeResponsavel: "",
    cep: "",
    endereco: "",
    telefone: "",
    website: "",
    instagram: "",
  });

  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      const user = localStorage.getItem("user");
      if (!user) {
        setErrorMessage("Usuário não autenticado. Faça login novamente.");
        return;
      }

      const parsedUser = JSON.parse(user);
      const token = parsedUser.token;
      const uuid = parsedUser.uuid;
      const BASE_URL = import.meta.env.VITE_BASE_URL;

      try {
        const response = await fetch(`${BASE_URL}get_ong/${uuid}`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "x-access-token": token,
          },
        });

        if (!response.ok) throw new Error("Erro ao buscar dados");

        const data = await response.json();

        setFormData({
          nomeONG: data.ong_name || "",
          nomeResponsavel: data.responsavel || "",
          cep: data.cep || "",
          endereco: data.address || "",
          telefone: data.phone || "",
          website: data.website || "",
          instagram: data.instagram || "",
        });
      } catch (error) {
        console.error("Erro ao buscar dados:", error);
        setErrorMessage("Erro ao buscar dados da ONG.");
      }
    };

    fetchData();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    const user = localStorage.getItem("user");
    if (!user) {
      setErrorMessage("Usuário não autenticado.");
      return;
    }

    const parsedUser = JSON.parse(user);
    const token = parsedUser.token;
    const BASE_URL = import.meta.env.VITE_BASE_URL;

    try {
      const body = {
        ong_name: formData.nomeONG,
        responsavel: formData.nomeResponsavel,
        cep: formData.cep,
        address: formData.endereco,
        phone: formData.telefone,
        website: formData.website,
        instagram: formData.instagram,
      };

      const response = await fetch(`${BASE_URL}update_ong`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "x-access-token": token,
        },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Erro ao atualizar perfil");
      }

      setSuccessMessage("Perfil atualizado com sucesso!");
    } catch (error: any) {
      setErrorMessage(error.message || "Erro ao atualizar dados.");
    }
  };

  return (
    <BackgroundModal>
      <Heading align="center" variant="h1" margin="small">
        Perfil da ONG
      </Heading>
      <FormGrid onSubmit={handleSubmit}>
        <div>
          <InputLabel>Nome da ONG:</InputLabel>
          <Input name="nomeONG" value={formData.nomeONG} onChange={handleChange} />
        </div>
        <div>
          <InputLabel>Responsável:</InputLabel>
          <Input name="nomeResponsavel" value={formData.nomeResponsavel} onChange={handleChange} />
        </div>
        <div>
          <InputLabel>CEP:</InputLabel>
          <Input name="cep" value={formData.cep} onChange={handleChange} />
        </div>
        <div>
          <InputLabel>Endereço:</InputLabel>
          <Input name="endereco" value={formData.endereco} onChange={handleChange} />
        </div>
        <div>
          <InputLabel>Telefone:</InputLabel>
          <Input name="telefone" value={formData.telefone} onChange={handleChange} />
        </div>
        <div>
          <InputLabel>Website:</InputLabel>
          <Input name="website" value={formData.website} onChange={handleChange} />
        </div>
        <div>
          <InputLabel>Instagram:</InputLabel>
          <Input name="instagram" value={formData.instagram} onChange={handleChange} />
        </div>

        <div style={{ marginTop: 2 }}>
          <InputLabel>Senha:</InputLabel>
          <Button
            style={{ width: "100%", backgroundColor: "#f0f0f0", color: "#000" }}
            onClick={() => { navigate("/change_password") }}>
            Alterar senha
          </Button>
        </div>

        <div>
        <ButtonConfirmacao>Salvar Alterações</ButtonConfirmacao>
          {errorMessage && <ErrorBox>{errorMessage}</ErrorBox>}
          {successMessage && <p style={{ color: "green", marginTop: "10px" }}>{successMessage}</p>}
        </div>
      </FormGrid>
    </BackgroundModal>
  );
}

export default EditProfile;
