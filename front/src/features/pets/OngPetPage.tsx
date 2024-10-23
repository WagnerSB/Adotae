import {
    PetPageContainer,
    PetGrid,
  } from './PetComponents';
  import { useFindPetsByOng } from "../../hooks/usePet";
  import { Pet } from "./Pet";
  import { Link, useNavigate } from 'react-router-dom';
  import { PencilIcon } from '@heroicons/react/24/outline';
import SimplePage from '../utils/SimplePage';
  const PetPage: React.FC = () => {
    const ongId = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')!).uuid : ''; // Obtém o ID da ONG do localStorage
    const { data: pets, isLoading, error } = useFindPetsByOng(ongId); // Busca os pets da ONG
    const navigate = useNavigate()    
  
    if (isLoading) return <p>Carregando...</p>
    if (error) return <p>Erro ao carregar pets.</p>;


  
    return (
        <SimplePage title='Meus Pets'>
          <PetGrid>
          {pets?.map((pet) => (
            <div onClick={()=>navigate(`/ong/pet/${pet._id}`)}>

              <Pet pet={pet} editable={true} />
            </div>
              
            ))}
          </PetGrid>
        </SimplePage>
      );
    };
  
  export default PetPage;
  