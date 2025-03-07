import { PetPageContainer, PetGrid, PetFilterContainer, FilterTitle, FilterForm, FilterInput, FilterButton } from "./PetComponents";
import { useFindAllPets } from "../../hooks/usePet";
import { Pet } from "./Pet";
import { useState } from "react";

const PetPage: React.FC = () => {
  const { data: pets } = useFindAllPets();
  const [especie, setEspecie] = useState("");
  const [sexo, setSexo] = useState("");
  const [porte, setPorte] = useState("");

  const handleFilterSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <PetPageContainer>
      <PetFilterContainer>
        <FilterTitle>Filtros</FilterTitle>
        <FilterForm onSubmit={handleFilterSubmit}>
          <FilterInput value={especie} onChange={(e) => setEspecie(e.target.value)}>
            <option value="">Espécie</option>
            <option value="cachorro">Cachorro</option>
            <option value="gato">Gato</option>
            <option value="outro">Outro</option>
          </FilterInput>
          <FilterInput value={sexo} onChange={(e) => setSexo(e.target.value)}>
            <option value="">Sexo</option>
            <option value="masculino">Masculino</option>
            <option value="feminino">Feminino</option>
          </FilterInput>
          <FilterInput value={porte} onChange={(e) => setPorte(e.target.value)}>
            <option value="">Porte</option>
            <option value="pequeno">Pequeno</option>
            <option value="medio">Médio</option>
            <option value="grande">Grande</option>
          </FilterInput>
          <FilterButton type="submit">Aplicar</FilterButton>
        </FilterForm>
      </PetFilterContainer>
      <PetGrid>{pets?.map((pet) => <Pet pet={pet} key={pet?._id} />)}</PetGrid>
    </PetPageContainer>
  );
};

export default PetPage;