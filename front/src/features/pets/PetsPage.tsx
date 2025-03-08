import { PetPageContainer, PetGrid, PetFilterContainer, FilterTitle, FilterForm, FilterInput, FilterButton } from "./PetComponents";
import { useSearchPets } from "../../hooks/usePet";
import { Pet } from "./Pet";
import { useState } from "react";

const PetPage: React.FC = () => {
  const [filters, setFilters] = useState({
    especie: "",
    sexo: "",
    porte: "",
  });

  const [appliedFilters, setAppliedFilters] = useState({
    especie: "",
    sexo: "",
    porte: "",
  });

  const { data: pets, isLoading, isError } = useSearchPets(appliedFilters);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prevFilters) => ({
      ...prevFilters,
      [name]: value
    }));
  };

  const handleFilterSubmit = (event) => {
    event.preventDefault();
    setAppliedFilters(filters);
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }
  if (isError) {
    return <div>Error loading pets</div>;
  }

  return (
    <PetPageContainer>
      <PetFilterContainer>
        <FilterTitle>Filtros</FilterTitle>
        <FilterForm onSubmit={handleFilterSubmit}>
          <FilterInput name="especie" value={filters.especie} onChange={handleFilterChange}>
            <option value="">Espécie</option>
            <option value="cachorro">Cachorro</option>
            <option value="gato">Gato</option>
            <option value="outro">Outro</option>
          </FilterInput>
          <FilterInput name="sexo" value={filters.sexo} onChange={handleFilterChange}>
            <option value="">Sexo</option>
            <option value="masculino">Masculino</option>
            <option value="feminino">Feminino</option>
          </FilterInput>
          <FilterInput name="porte" value={filters.porte} onChange={handleFilterChange}>
            <option value="">Porte</option>
            <option value="pequeno">Pequeno</option>
            <option value="medio">Médio</option>
            <option value="grande">Grande</option>
          </FilterInput>
          <FilterButton type="submit">Aplicar</FilterButton>
        </FilterForm>
      </PetFilterContainer>
      <PetGrid>
        {Array.isArray(pets) && pets.map((pet) => <Pet pet={pet} key={pet?._id} />)}
      </PetGrid>
    </PetPageContainer>
  );
};

export default PetPage;