import {
    PetPageContainer,
    PetGrid,
  } from './PetComponents';
  import { useFindPetsByOng } from "../../hooks/usePet";
  import { Pet } from "./Pet";
  import { Link } from 'react-router-dom';
  import { PencilIcon } from '@heroicons/react/24/outline';
  const PetPage: React.FC = () => {
    const ongId = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')!).uuid : ''; // Obtém o ID da ONG do localStorage
    const { data: pets, isLoading, error } = useFindPetsByOng(ongId); // Busca os pets da ONG
  
    if (isLoading) return <p>Carregando...</p>
    if (error) return <p>Erro ao carregar pets.</p>;
  
    return (
        <PetPageContainer>
          <PetGrid>
            {pets?.map((pet) => (
              <div key={pet._id} style={{ position: 'relative' }}>
                <Pet pet={pet} />
                <Link to={`/ong/editar-pet/${pet._id}`} style={{ position: 'absolute', top: '10px', right: '10px', textDecoration: 'none' }}>
                <div style={{ backgroundColor: '#66ccff', padding: '5px', borderRadius: '4px', margin:"5px" }}>
                <PencilIcon // Icone do lápis
                  style={{ cursor: 'pointer' }}
                  height={30}
                  color="black"
                />
              </div>
                </Link>
              </div>
            ))}
          </PetGrid>
        </PetPageContainer>
      );
    };
  
  export default PetPage;
  