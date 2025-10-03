import SimplePage from "../utils/SimplePage";
import Input from "../utils/Input";
import { theme } from "../utils/theme";
import TagAutocomplete from "../utils/TagAutocomplete";
import Button from "../utils/Button";
import { InputLabel } from "../utils/InputLabel";
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { TrashIcon } from "@heroicons/react/24/outline";
import { useReadPetByUuid } from "../../hooks/usePet";
import { } from "@tanstack/react-query";

export default function EditPet() {
  const { petuuid, uuid } = useParams();
  const { data: pet } = useReadPetByUuid(String(petuuid));
  const [name, setName] = useState("");
  const [descricao, setDescricao] = useState("");
  const [especie, setEspecie] = useState("");
  const [sexo, setSexo] = useState("");
  const [porte, setPorte] = useState("");
  const [castrado, setCastrado] = useState("sim");
  const [local, setLocal] = useState("");
  const [fotos, setFotos] = useState<File[]>([]);
  const [fotosBase64, setFotosBase64] = useState<string[]>([]);
  const [tags, setTags] = useState<string[]>([]);
  const [fotosParaDeletar, setFotosParaDeletar] = useState<string[]>([]);
  const [jaAdotado, setJaAdotado] = useState(false)
  const navigate = useNavigate();

  useEffect(() => {
    if (pet) {
      setName(pet.nome);
      setEspecie(pet.especie);
      setSexo(pet.sexo);
      setPorte(pet.porte);
      setLocal(pet.local);
      setTags(pet.tags || []);
      setDescricao(pet.descricao);
      setCastrado(pet.castrado);
      setFotosBase64(pet.fotos || []);
      setJaAdotado(!!pet.dataAdocao);
    }
  }, [pet]);
  const handleFotosChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      setFotos(Array.from(event.target.files));
    }
  };

  const handleDeletePhoto = (foto: any) => {
    const confirmDelete = window.confirm(
      "Você tem certeza que deseja deletar esta foto?",
    );
    if (confirmDelete) {
      setFotosParaDeletar((prev) => [...prev, foto]); // Adiciona a foto à lista de fotos a serem deletadas
      setFotosBase64((prev) => {
        const index = prev.findIndex((f) => f === foto); // Encontra o índice da primeira ocorrência
        if (index > -1) {
          return prev.filter((_, i) => i !== index); // Retorna as fotos, exceto a que foi excluída
        }
        return prev; // Retorna o estado original se a foto não for encontrada
      });
    }
  };

  const enviarFormulario = async (event: any) => {
    event.preventDefault();

    const newPhotoPromises = fotos.map((file) => {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
    });

    const base64NewPhotos = await Promise.all(newPhotoPromises);

    // Combina fotos existentes com novas fotos
    const allPhotos = [...fotosBase64, ...base64NewPhotos];
    const data = {
      descricao,
      especie,
      local,
      nome: name,
      porte,
      sexo,
      tags,
      fotos: allPhotos,
      castrado,
      jaAdotado,
      fotosParaDeletar: fotosParaDeletar
    };

    const user = localStorage.getItem("user");
    if (!user) {
      alert('Usuário não autenticado. Por favor, faça login novamente.');
      return;
    }
    const parsedUser = JSON.parse(user);
    const token = parsedUser.token;
    const BASE_URL = import.meta.env.VITE_BASE_URL;

    try {
      const response = await fetch(`${BASE_URL}update/${petuuid}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "x-access-token": token,
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        const result = await response.json();
        alert("Cadastro atualizado com sucesso!");
        navigate(-1);
      } else {
        alert("Erro ao atualizar: " + response.statusText);
      }
    } catch (error) {
      console.error("Erro ao enviar o formulário:", error);
      alert("Erro ao enviar o formulário.");
    }
  };

  return (
    <SimplePage title="Editar pet">
      <form onSubmit={enviarFormulario}>
        <InputLabel>Nome do animal:</InputLabel>
        <Input
          placeholder="Nome"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "2rem",
          }}
        >
          <div>
            <InputLabel>Especie:</InputLabel>
            <Input
              as={"select"}
              value={especie}
              onChange={(e) => setEspecie(e.target.value)}
            >
              <option value="cachorro">Cachorro</option>
              <option value="gato">Gato</option>
            </Input>
          </div>
          <div>
            <InputLabel>Porte:</InputLabel>
            <Input
              as={"select"}
              value={porte}
              onChange={(e) => setPorte(e.target.value)}
            >
              <option value="pequeno">Pequeno</option>
              <option value="medio">Medio</option>
              <option value="grande">Grande</option>
            </Input>
          </div>
        </div>
        <InputLabel>Sexo:</InputLabel>
        <Input
          as={"select"}
          value={sexo}
          onChange={(e) => setSexo(e.target.value)}
        >
          <option value="masculino">Masculino</option>
          <option value="feminino">Feminino</option>
        </Input>
        <InputLabel>Castrado:</InputLabel>
        <Input
          as={"select"}
          value={castrado}
          onChange={(e) => setCastrado(e.target.value)}
        >
          <option value="sim">Sim</option>
          <option value="nao">Não</option>
        </Input>
        <InputLabel>Local:</InputLabel>
        <Input
          placeholder="Nome"
          value={local}
          onChange={(e) => setLocal(e.target.value)}
        />
        <InputLabel>Características:</InputLabel>
        <TagAutocomplete tags={tags} setTags={setTags}></TagAutocomplete>
        <InputLabel>Descrição:</InputLabel>
        <Input
          as={"textarea"}
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
        />
        <InputLabel>Fotos:</InputLabel>
        <Input type="file" accept="image/*" onChange={handleFotosChange} multiple />
        <InputLabel>Fotos existentes:</InputLabel>
        {fotosBase64?.map((foto, index) => (
          <div
            style={{
              position: "relative",
              display: "inline-block",
              margin: "5px",
            }}
            key={index}
          >
            <img
              src={foto}
              alt={`Foto ${index}`}
              style={{ width: "100px", height: "auto" }}
            />
            <TrashIcon
              style={{
                position: "absolute",
                top: "5px",
                right: "5px",
                cursor: "pointer",
              }}
              onClick={() => handleDeletePhoto(foto)}
              height={20}
              color="red"
            />
          </div>
        ))}
        <div style={{ marginTop: `${theme.sizes.small}` }}>
          <Input type='checkbox' name='jaAdotado' id="jaAdotado" checked={jaAdotado}
            onChange={(e) => setJaAdotado(e.target.checked)}
            style={{ width: 'auto', marginRight: '0.5rem' }} />Marcar como adotado
          <Button align="right" colorType="primary" variant="filled" style={{ marginTop: '1rem', marginBottom: '1rem' }}>
            Atualizar
          </Button>
        </div>
      </form>
    </SimplePage>
  );
}
