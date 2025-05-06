import { PetGrid } from './PetComponents';
import { useFindPetsByOng } from "../../hooks/usePet";
import { Pet } from "./Pet";
import { useNavigate, useParams } from 'react-router-dom';
import SimplePage from '../utils/SimplePage';
import styled from 'styled-components';
import { theme } from '../utils/theme';
import { FaPlusCircle } from 'react-icons/fa';
import { useState } from 'react';
import Pagination from '../utils/Pagination';
import Spinner from '../utils/Spinner';

const AddPetCard = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 216px;
  height: 290px;
  border-radius: 10px;
  border: 2px dashed ${theme.colors.primary};
  background-color: ${theme.colors.onPrimaryContainer};
  color: ${theme.colors.primary};
  cursor: pointer;
  transition: transform 0.3s;
  
  &:hover {
    transform: scale(1.05);
  }

  @media (max-width: 768px) {
    margin-bottom: 1rem;
  }
`;

const AddPetIcon = styled(FaPlusCircle)`
  font-size: 3rem;
  margin-bottom: 0.5rem;
`;

const AddPetText = styled.p`
  font-size: 1.2rem;
  font-weight: bold;
`;

const PetPage: React.FC = () => {
  const { uuid } = useParams();
  const [page, setPage] = useState(1);
  const { data: { documents: pets = [], page: pg, per_page, total_documents } = {}, isLoading, error } = useFindPetsByOng(uuid || "", page);
  const paginationInfo = { page: pg, per_page, total_documents };
  const navigate = useNavigate();

  if (isLoading) return <Spinner />;
  if (error) return <p>Erro ao carregar pets.</p>;

  return (
    <SimplePage title='Meus Pets'>
      <PetGrid style={{ "marginTop": "1rem" }}>
        <AddPetCard onClick={() => navigate(`./../novo-pet`)}>
          <AddPetIcon />
          <AddPetText>Adicionar novo PET</AddPetText>
        </AddPetCard>
        {pets?.map((pet) => (
          <div key={pet._id}>
            <Pet pet={pet} editable={true} />
          </div>
        ))}
      </PetGrid>
      <Pagination
        totalDocuments={paginationInfo.total_documents ?? 0}
        perPage={paginationInfo.per_page ?? 20}
        currentPage={page}
        setPage={setPage}
      />
    </SimplePage>
  );
};

export default PetPage;