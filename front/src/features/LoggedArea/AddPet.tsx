import SimplePage from "../utils/SimplePage";
import Input from "../utils/Input";
import { theme } from "../utils/theme";
import TagAutocomplete from "../utils/TagAutocomplete";
import Button from "../utils/Button";
import { InputLabel } from "../utils/InputLabel";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";

const ErrorBox = styled.div`
  background-color: #f8d7da;
  color: #721c24;
  padding: 10px;
  margin-top: 10px;
  border: 1px solid #f5c6cb;
  border-radius: 4px;
`;

export default function AddPet() {
  const [name, setName] = useState("");
  const [descricao, setDescricao] = useState("");
  const [especie, setEspecie] = useState("cachorro");
  const [sexo, setSexo] = useState("masculino");
  const [porte, setPorte] = useState("pequeno");
  const [castrado, setCastrado] = useState("sim");
  const [local, setLocal] = useState("");
  const [fotos, setFotos] = useState([]);
  const [tags, setTags] = useState<string[]>([]);
  const [errorMessage, setErrorMessage] = useState("");
  const handleFotosChange = (event) => {
    setFotos(event.target.files);
  };
  const navigate = useNavigate();

  const enviarFormulario = async (event) => {
    event.preventDefault();
    // console.log({ name, especie, porte, sexo, tags}); 

    const photoPromises = Array.from(fotos).map(file => {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
    });

    const base64Photos = await Promise.all(photoPromises);

    const data = {
      descricao,
      especie,
      local,
      nome: name,
      porte,
      sexo,
      tags,
      fotos: base64Photos,
    };
    // console.log('data :>> ', data);

    // Recupera o token do localStorage
    const user = localStorage.getItem('user'); // Certifique-se de que a chave é correta
    const parsedUser = JSON.parse(user); // Analisa a string para um objeto
    const token = parsedUser.token;
    const BASE_URL = import.meta.env.VITE_BASE_URL;
    try {
      const response = await fetch(`${BASE_URL}create`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-access-token': token,
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        const result = await response.json();
        console.log('Sucesso:', result);
        alert('Cadastro realizado com sucesso!');
        navigate(-1);
      } else {
        const errorResult = await response.json();
        // console.error('Erro:', response.status, errorResult.error);
        setErrorMessage('Erro ao cadastrar: ' + errorResult.error);
      }
    } catch (error) {
      console.error('Erro ao enviar o formulário:', error);
      setErrorMessage('Erro ao enviar o formulário.');
    }
  };

  return (
    <SimplePage title="Adicionar pet">
      <form onSubmit={enviarFormulario}>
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


              <option value="Cachorro">Cachorro</option>
              <option value="Gato">Gato</option>
            </Input>
          </div>
          <div>
            <InputLabel>Porte:</InputLabel>
            <Input as={"select"} onChange={(e) => setPorte(e.target.value)}>
              <option value="Pequeno">Pequeno</option>
              <option value="Medio">Medio</option>
              <option value="Grande">Grande</option>
            </Input>
          </div>
        </div>
        <InputLabel>Sexo:</InputLabel>
        <Input as={"select"} onChange={(e) => setSexo(e.target.value)}>
          <option value="Masculino">Masculino</option>
          <option value="Feminino">Feminino</option>
        </Input>
        <InputLabel>Castrado:</InputLabel>
        <Input as={"select"} onChange={(e) => setCastrado(e.target.value)}>
          <option value="Sim">Sim</option>
          <option value="Nao">Não</option>
        </Input>
        <InputLabel>Local:</InputLabel>
        <Input placeholder="Nome" onChange={(e) => setLocal(e.target.value)} />
        <InputLabel>Características:</InputLabel>
        <TagAutocomplete tags={tags} setTags={setTags}></TagAutocomplete>
        <InputLabel>Descrição:</InputLabel>
        <Input as={"textarea"} onChange={(e) => setDescricao(e.target.value)} />
        <InputLabel>Fotos:</InputLabel>
        <Input type="file" onChange={handleFotosChange} multiple />
        {errorMessage && <ErrorBox>{errorMessage}</ErrorBox>}
        <div style={{ marginTop: `${theme.sizes.small}` }}>
          <Button align="right" colorType="primary" variant="filled">
            Criar
          </Button>
        </div>
      </form>
    </SimplePage>
  );
}
