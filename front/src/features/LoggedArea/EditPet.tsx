import SimplePage from "../utils/SimplePage";
import Input from "../utils/Input";
import { theme } from "../utils/theme";
import TagAutocomplete from "../utils/TagAutocomplete";
import Button from "../utils/Button";
import { InputLabel } from "../utils/InputLabel";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

export default function EditPet() {
  const { uuid } = useParams(); // Obtemos o ID do pet da URL
  const [name, setName] = useState("");
  const [descricao, setDescricao] = useState("");
  const [especie, setEspecie] = useState("cachorro");
  const [sexo, setSexo] = useState("masculino");
  const [porte, setPorte] = useState("pequeno");
  const [castrado, setCastrado] = useState("sim");
  const [local, setLocal] = useState("");
  const [fotos, setFotos] = useState([]);
  const [tags, setTags] = useState<string[]>([]);

  // Função para buscar dados do pet
  useEffect(() => {
    const fetchPetData = async () => {
      try {
        const response = await fetch(`http://localhost:3000/read/${uuid}`); // Acesse a API para buscar o pet pelo ID
        const petData = await response.json();

        // Preenche os campos do formulário com os dados do pet
        setName(petData.nome);
        setDescricao(petData.descricao);
        setEspecie(petData.especie);
        setSexo(petData.sexo);
        setPorte(petData.porte);
        setCastrado(petData.castrado);
        setLocal(petData.local);
        setTags(petData.tags || []);
        // Aqui você pode carregar fotos se necessário
      } catch (error) {
        console.error('Erro ao buscar dados do pet:', error);
      }
    };

    fetchPetData();
  }, [uuid]);

  const handleFotosChange = (event) => {
    setFotos(event.target.files);
  };

  const enviarFormulario = async (event) => {
    event.preventDefault();
    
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

    const user = localStorage.getItem('user'); 
    const parsedUser = JSON.parse(user);
    const token = parsedUser.token;

    try {
      const response = await fetch(`http://localhost:3000/update/${uuid}`, { // A rota para atualizar
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'x-access-token': token,
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        const result = await response.json();
        alert('Cadastro atualizado com sucesso!');
      } else {
        alert('Erro ao atualizar: ' + response.statusText);
      }
    } catch (error) {
      console.error('Erro ao enviar o formulário:', error);
      alert('Erro ao enviar o formulário.');
    }
  };

  return (
    <SimplePage title="Editar pet">
      <form onSubmit={enviarFormulario}>
        <InputLabel>Nome do animal:</InputLabel>
        <Input placeholder="Nome" value={name} onChange={(e) => setName(e.target.value)} />

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }}>
          <div>
            <InputLabel>Especie:</InputLabel>
            <Input as={"select"} value={especie} onChange={(e) => setEspecie(e.target.value)}>
              <option value="cachorro">Cachorro</option>
              <option value="gato">Gato</option>
            </Input>
          </div>
          <div>
            <InputLabel>Porte:</InputLabel>
            <Input as={"select"} value={porte} onChange={(e) => setPorte(e.target.value)}>
              <option value="pequeno">Pequeno</option>
              <option value="medio">Medio</option>
              <option value="grande">Grande</option>
            </Input>
          </div>
        </div>
        <InputLabel>Sexo:</InputLabel>
        <Input as={"select"} value={sexo} onChange={(e) => setSexo(e.target.value)}>
          <option value="masculino">Masculino</option>
          <option value="feminino">Feminino</option>
        </Input>
        <InputLabel>Castrado:</InputLabel>
        <Input as={"select"} value={castrado} onChange={(e) => setCastrado(e.target.value)}>
          <option value="sim">Sim</option>
          <option value="nao">Não</option>
        </Input>
        <InputLabel>Local:</InputLabel>
        <Input placeholder="Nome" value={local} onChange={(e) => setLocal(e.target.value)} />
        <InputLabel>Características:</InputLabel>
        <TagAutocomplete tags={tags} setTags={setTags}></TagAutocomplete>
        <InputLabel>Descrição:</InputLabel>
        <Input as={"textarea"} value={descricao} onChange={(e) => setDescricao(e.target.value)} />
        <InputLabel>Fotos:</InputLabel>
        <Input type="file" onChange={handleFotosChange} multiple />
        <div style={{ marginTop: `${theme.sizes.small}` }}>
          <Button align="right" colorType="primary" variant="filled">
            Atualizar
          </Button>
        </div>
      </form>
    </SimplePage>
  );
}
