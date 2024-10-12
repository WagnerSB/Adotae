import styled from 'styled-components';


export const PetPageContainer = styled.div`
  display: flex;
  justify-content: center;
  padding: 20px;
`;

// Grid responsivo
export const PetGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(1, 1fr); // 1 coluna por padrão (para mobile)
  gap: 20px;
  width: 100%;
  max-width: 1200px; // Limita a largura da página

  @media (min-width: 768px) {
    grid-template-columns: repeat(
      3,
      1fr
    ); // 3 colunas a partir de tablets/desktops
  }
`;


// Componente do Card
export const PetCard = styled.div`
  width: 220px;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s;
  background-color: #fffffa;
  margin: 10px;

  &:hover {
    box-shadow: 2px 4px 8px rgba(0, 0, 0, 0.1);
  }
`;

// Componente da Imagem
export const PetCardImage = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
`;

// Componente da Informação do Pet
export const PetCardInfo = styled.div`
  padding-top: 10px;
  padding-bottom: 15px;
  padding-left: 15px;
  padding-right: 15px;
  text-align: left;
`;

// Nome do Pet
export const PetCardName = styled.h2`
  font-size: 1.2rem;
  padding-bottom: 0.3rem;
`;

// Sexo do Pet
export const PetCardGender = styled.p`
  font-size: 1rem;
  color: #555;
`;
