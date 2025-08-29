import { PetPageContainer, PetGrid, PetFilterContainer, FilterTitle, FilterForm, FilterInput, FilterButton, SearchContainer, SearchInput } from "./PetComponents";
import { useSearchPets } from "../../hooks/usePet";
import { Pet } from "./Pet";
import { useState, useEffect } from "react";
import TagFilter from "../utils/TagFilter";
import Pagination from "../utils/Pagination";
import Spinner from "../utils/Spinner";
import Skeleton from "../utils/Skeleton";
import PetCardSkeleton from "../utils/CardSkeleton";

const PetPage: React.FC = () => {
  const [filters, setFilters] = useState(() => {
    const savedFilters = localStorage.getItem('filters');
    return savedFilters ? JSON.parse(savedFilters) : {
      especie: "",
      sexo: "",
      porte: "",
      nome: "",
      tags: []
    };
  });

  const [appliedFilters, setAppliedFilters] = useState(filters);

  const [page, setPage] = useState(() => {
    const savedPage = localStorage.getItem('page');
    return savedPage ? JSON.parse(savedPage) : 1;
  });

  const { data: { documents: pets = [], page: pg, per_page, total_documents } = {}, isLoading, isError } = useSearchPets(appliedFilters, page);
  const paginationInfo = { page: pg, per_page, total_documents };

  useEffect(() => {
    localStorage.setItem('filters', JSON.stringify(filters));
  }, [filters]);

  useEffect(() => {
    localStorage.setItem('page', JSON.stringify(page));
  }, [page]);

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFilters((prevFilters: typeof filters) => ({
      ...prevFilters,
      [name]: value
    }));
  };

  const handleFilterSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPage(1);
    setAppliedFilters(filters);
  };

  if (isError) {
    return <div>Erro ao buscar pets</div>;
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
              <TagFilter tags={filters.tags} setTags={(tags: [string]) => setFilters((prevFilters: typeof filters) => ({ ...prevFilters, tags }))} />
              <SearchInput
                type="text"
                name="nome"
                placeholder="Buscar por nome"
                value={filters.nome}
                onChange={handleFilterChange}
              />
              <FilterButton type="submit" style={{ padding: '10px' }}>Buscar</FilterButton>
            </SearchContainer>
          </div>
        </FilterForm>
      </PetFilterContainer>
      <PetGrid>
        {!isLoading ? (
          Array.isArray(pets) && pets.map((pet) => <Pet pet={pet} key={pet?._id} />)) : (

          Array.from({ length: 10 }).map((_, index) => (
            <PetCardSkeleton key={index} />
          ))
        )}
      </PetGrid>
      <Pagination
        totalDocuments={paginationInfo.total_documents ?? 0}
        perPage={paginationInfo.per_page ?? 20}
        currentPage={page}
        setPage={setPage}
      />
    </PetPageContainer>
  );
};

export default PetPage;