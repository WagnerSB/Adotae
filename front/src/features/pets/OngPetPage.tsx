import { PetGrid } from './PetComponents';
import { useFindPetsByOng } from "../../hooks/usePet";
import { Pet } from "./Pet";
import { useNavigate, useParams } from 'react-router-dom';
import SimplePage from '../utils/SimplePage';
import styled from 'styled-components';
import { theme } from '../utils/theme';
import { FaPlusCircle } from 'react-icons/fa';

const AddPetCard = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 220px;
  height: 220px;
  border-radius: 10px;
  border: 2px dashed ${theme.colors.primary};
  background-color: ${theme.colors.onPrimaryContainer};
  color: ${theme.colors.primary};
  cursor: pointer;
  transition: transform 0.3s;
  margin-top: 2rem;
  margin-bottom: 2rem;
  &:hover {
    transform: scale(1.05);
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
  const { data: pets, isLoading, error } = useFindPetsByOng(uuid);
  const navigate = useNavigate();

  if (isLoading) return <p>Carregando...</p>;
  if (error) return <p>Erro ao carregar pets.</p>;

  return (
    <SimplePage title='Meus Pets'>
      <PetGrid style={{"marginTop":"1rem"}}>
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
    </SimplePage>
  );
};

export default PetPage;