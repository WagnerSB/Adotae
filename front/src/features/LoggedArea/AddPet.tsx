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
  const [fotos, setFotos] = useState([]);

  const handleFotosChange = (event) => {
    setFotos(event.target.files);
  };

  const enviarFormulario = async (event) => {
    event.preventDefault();
    console.log({ name, especie, porte, sexo, tags}); 
    // return;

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

    // Recupera o token do localStorage
    const user = localStorage.getItem('user'); // Certifique-se de que a chave é correta
    const parsedUser = JSON.parse(user); // Analisa a string para um objeto
    const token = parsedUser.token;

    try {
      console.log("TOKEN: "+token);
        const response = await fetch('http://localhost:3000/create', {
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
        } else {
            console.error('Erro:', response.status, response.statusText);
            alert('Erro ao cadastrar: ' + response.statusText);
        }
    } catch (error) {
        console.error('Erro ao enviar o formulário:', error);
        alert('Erro ao enviar o formulário.');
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
      <InputLabel>Fotos:</InputLabel>
      <Input type="file" onChange={handleFotosChange} multiple />
      <div style={{ marginTop: `${theme.sizes.small}` }}>
        <Button align="right" colorType="primary" variant="filled">
          Criar
        </Button>
      </div>
      </form>
    </SimplePage>
  );
}
