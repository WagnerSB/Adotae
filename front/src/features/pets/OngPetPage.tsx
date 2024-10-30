import {
    PetGrid,
  } from './PetComponents';
  import { useFindPetsByOng } from "../../hooks/usePet";
  import { Pet } from "./Pet";
  import { useNavigate, useParams } from 'react-router-dom';

import SimplePage from '../utils/SimplePage';
const PetPage: React.FC = () => {
    
    const {uuid} = useParams()
console.log(uuid)
    const { data: pets, isLoading, error } = useFindPetsByOng(uuid); 
    const navigate = useNavigate()    
  
    if (isLoading) return <p>Carregando...</p>
    if (error) return <p>Erro ao carregar pets.</p>;


  
    return (
        <SimplePage title='Meus Pets'>
          <PetGrid>
          {pets?.map((pet) => (
            <div onClick={()=>navigate(`${pet._id}`)}>

              <Pet pet={pet} editable={true} />
            </div>
              
            ))}
          </PetGrid>
        </SimplePage>
      );
    };
  
  export default PetPage;
  
