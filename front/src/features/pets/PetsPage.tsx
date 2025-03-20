import { PetPageContainer, PetGrid, PetFilterContainer, FilterTitle, FilterForm, FilterInput, FilterButton, SearchContainer, SearchInput } from "./PetComponents";
import { useSearchPets } from "../../hooks/usePet";
import { Pet } from "./Pet";
import { useState, useEffect } from "react";
import TagFilter from "../utils/TagFilter";
import Pagination from "../utils/Pagination";

const PetPage: React.FC = () => {
  const [filters, setFilters] = useState({
    especie: "",
    sexo: "",
    porte: "",
    nome: "",
    tags: []
  });

  const [appliedFilters, setAppliedFilters] = useState({
    especie: "",
    sexo: "",
    porte: "",
    nome: "",
    tags: []
  });

  const [page, setPage] = useState(1);
  const { data: { documents: pets = [], page: pg, per_page, total_documents } = {}, isLoading, isError } = useSearchPets(appliedFilters, page);
  const paginationInfo = { page: pg, per_page, total_documents };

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

  // if (isLoading) {
  //   return <div>Loading...</div>;
  // }
  if (isError) {
    return <div>Error loading pets</div>;
  }

  return (
    <PetPageContainer>
      <PetFilterContainer>
        <FilterTitle>Filtros</FilterTitle>
        <FilterForm onSubmit={handleFilterSubmit}>
        <div className="filter-row">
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
          </div>
          <div className="search-row">
          <SearchContainer>
          <TagFilter tags={filters.tags} setTags={(tags) => setFilters((prevFilters) => ({ ...prevFilters, tags }))} />
            <SearchInput
              type="text"
              name="nome"
              placeholder="Buscar por nome"
              value={filters.nome}
              onChange={handleFilterChange}
            />
          <FilterButton type="submit">Buscar</FilterButton>
          </SearchContainer>
          </div>
        </FilterForm>
      </PetFilterContainer>
      {!isLoading ? 
      (<PetGrid>
        {Array.isArray(pets) && pets.map((pet) => <Pet pet={pet} key={pet?._id} />)}
      </PetGrid>) : (
        <p>Carregando...</p>
      )}
      <Pagination
        totalDocuments = {paginationInfo.total_documents}
        perPage = {paginationInfo.per_page}
        currentPage = {page}
        setPage = {setPage}
      />
    </PetPageContainer>
  );
};

export default PetPage;