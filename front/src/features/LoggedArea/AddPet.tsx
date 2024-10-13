import React, { useState } from "react";
import SimplePage from "../utils/SimplePage";
import Typography from "../utils/Typography";
import Input from "../utils/Input";
import styled from "styled-components";
import { getColor } from "../utils/themeUtils";
import { theme } from "../utils/theme";
import TagAutocomplete from "../utils/TagAutocomplete";

// Estilo para o seletor
const StyledSelect = styled.select`
  background-color: ${getColor("background")};
  color: ${getColor("text")};
  padding: 0.5rem;
  border-radius: 5px;
  border: 1px solid ${getColor("accent")};
  width: 100%;
  border: 1px solid ${theme.colors.primary};
  margin: 0.5rem 0;

  &:focus {
    border-color: ${getColor("primary")};
    outline: none;
    box-shadow: 0px 0px 5px ${getColor("primary")};
  }
`;

// Estilo para o textarea
const StyledTextarea = styled.textarea`
  background-color: ${getColor("background")};
  color: ${getColor("text")};
  padding: 0.75rem;
  border-radius: 5px;
  border: 1px solid ${theme.colors.primary};
  width: 100%;
  font-size: ${theme.sizes.medium};
  margin: 0.5rem 0;
  resize: vertical;

  &:focus {
    border-color: ${getColor("primary")};
    outline: none;
    box-shadow: 0px 0px 5px ${getColor("primary")};
  }
`;

export default function AddPet() {
  const [name, setName] = useState("");
  const [descricao, setDescricao] = useState("");
  const [especie, setEspecie] = useState("");

  return (
    <SimplePage title="Adicionar pet">
      <Typography color="primary" size="small">
        Nome do animal:
      </Typography>
      <Input placeholder="Nome" onChange={(e) => setName(e.target.value)} />

      <div
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }}
      >
        <div>
          <Typography color="primary" size="small">
            Especie:
          </Typography>

          <StyledSelect onChange={(e) => setEspecie(e.target.value)}>
            <option value="cachorro">Cachorro</option>
            <option value="gato">Gato</option>
          </StyledSelect>
        </div>
        <div>
          <Typography color="primary" size="small">
            Porte:
          </Typography>
          <StyledSelect onChange={(e) => setEspecie(e.target.value)}>
            <option value="pequeno">Pequeno</option>
            <option value="medio">Medio</option>
            <option value="grande">Grande</option>
          </StyledSelect>
        </div>
      </div>
      <Typography color="primary" size="small">
        Sexo:
      </Typography>
      <StyledSelect onChange={(e) => setEspecie(e.target.value)}>
        <option value="masculino">Masculino</option>
        <option value="feminino">Feminino</option>
      </StyledSelect>
      <Typography color="primary" size="small">
        Castrado:
      </Typography>
      <StyledSelect onChange={(e) => setEspecie(e.target.value)}>
        <option value="sim">Sim</option>
        <option value="nao">Não</option>
      </StyledSelect>
      <Typography color="primary" size="small">
        Local:
      </Typography>
      <Input placeholder="Nome" onChange={(e) => setName(e.target.value)} />
      <Typography color="primary" size="small">
        Características:
      </Typography>
      <TagAutocomplete></TagAutocomplete>
      <Typography color="primary" size="small">
        Descrição:
      </Typography>
      <StyledTextarea onChange={(e) => setDescricao(e.target.value)} />
    </SimplePage>
  );
}
