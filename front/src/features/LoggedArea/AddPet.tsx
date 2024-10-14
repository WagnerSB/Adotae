import SimplePage from "../utils/SimplePage";
import Input from "../utils/Input";
import { theme } from "../utils/theme";
import TagAutocomplete from "../utils/TagAutocomplete";
import Button from "../utils/Button";
import { InputLabel } from "../utils/InputLabel";
import { StyledSelect } from "../utils/StyledSelect";
import { StyledTextarea } from "../utils/StyledTextArea";
import { useState } from "react";

export default function AddPet() {
  const [name, setName] = useState("");
  const [descricao, setDescricao] = useState("");
  const [especie, setEspecie] = useState("");
  const [sexo, setSexo] = useState("");
  const [porte, setPorte] = useState("");
  const [castrado, setCastrado] = useState("");
  const [local, setLocal] = useState("");
  const [tags, setTags] = useState("");

  return (
    <SimplePage title="Adicionar pet">
      <InputLabel>Nome do animal:</InputLabel>
      <Input placeholder="Nome" onChange={(e) => setName(e.target.value)} />

      <div
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }}
      >
        <div>
          <InputLabel>Especie:</InputLabel>
          <Input
            as={"select"}
            onChange={(e) => setEspecie(e.target.value)}
          >


          <option value="cachorro">Cachorro</option>
          <option value="gato">Gato</option>
          </Input>
        </div>
        <div>
          <InputLabel>Porte:</InputLabel>
          <Input as={"select"} onChange={(e) => setPorte(e.target.value)}>
            <option value="pequeno">Pequeno</option>
            <option value="medio">Medio</option>
            <option value="grande">Grande</option>
          </Input>
        </div>
      </div>
      <InputLabel>Sexo:</InputLabel>
      <Input as={"select"} onChange={(e) => setSexo(e.target.value)}>
        <option value="masculino">Masculino</option>
        <option value="feminino">Feminino</option>
      </Input>
      <InputLabel>Castrado:</InputLabel>
      <Input as={"select"} onChange={(e) => setCastrado(e.target.value)}>
        <option value="sim">Sim</option>
        <option value="nao">Não</option>
      </Input>
      <InputLabel>Local:</InputLabel>
      <Input placeholder="Nome" onChange={(e) => setLocal(e.target.value)} />
      <InputLabel>Características:</InputLabel>
      <TagAutocomplete></TagAutocomplete>
      <InputLabel>Descrição:</InputLabel>
      <Input as={"textarea"} onChange={(e) => setDescricao(e.target.value)} />
      <div style={{ marginTop: `${theme.sizes.small}` }}>
        <Button align="right" colorType="primary" variant="filled">
          Criar
        </Button>
      </div>
    </SimplePage>
  );
}
