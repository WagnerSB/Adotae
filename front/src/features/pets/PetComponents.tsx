import styled from 'styled-components';
import { theme } from '../utils/theme';

export const PetPageContainer = styled.div`
  display: flex;
  justify-content: start;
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
      5,
      1fr
    ); // 3 colunas a partir de tablets/desktops
  }
`;


// Componente do Card
export const PetCard = styled.div`
  width: 220px;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: ${theme.shadows.level1};
  transition: transform 0.3s;
  background-color: ${theme.colors.onPrimaryContainer};
  margin: 10px;
  position: relative;

  &:hover {
    box-shadow: ${theme.shadows.level2};
  }
`;

// Componente da Imagem
export const PetCardImage = styled.img`
  width: 100%;
  height: auto;
  aspect-ratio: ${(props) => (props.isInfo ? "1.6" : "1")};
  object-fit: cover;
  border-radius: ${(props) => (props.isInfo ? "10px" : "0")};
  &:hover {
    cursor: pointer;
  }
`;

// Componente da Informação do Pet
export const PetCardInfo = styled.div`
  padding-top: 10px;
  padding-bottom: 15px;
  padding-left: 15px;
  padding-right: 15px;
  text-align: left;
  color: ${theme.colors.onSurface};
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
