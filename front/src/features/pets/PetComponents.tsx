import styled from 'styled-components';
import { theme } from '../utils/theme';

export const PetPageContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: start;
  padding: 20px;
  width: 100%;
`;

// Grid responsivo
export const PetGrid = styled.div`
  justify-content: flex-start;
  margin-bottom: 2rem;
  @media (min-width: 600px) {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 220px));
    gap: 20px;
    width: 100%;
    max-width: 1200px;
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
  position: relative;
  @media (max-width: 600px) {
  margin-bottom:20px
  }
  &:hover {
    transform: scale(1.05);
    box-shadow: ${theme.shadows.level2};
  }
`;

// Componente da Imagem
export const PetCardImage = styled.img.withConfig({
  shouldForwardProp: (prop) => prop !== "isInfo",
})<{ isInfo?: boolean }>`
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

export const PetFilterContainer = styled.div`
  width: 100%;
  max-width: 1200px;
  background-color: ${theme.colors.onPrimaryContainer};
  padding: 1rem;
  border-radius: 10px;
  margin-bottom: 20px;
`;

export const FilterTitle = styled.h3`
  color: ${theme.colors.primary};
  margin-bottom: 1rem;
`;

export const FilterForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 100%;

  .filter-row {
    display: flex;
    flex-wrap: wrap;
    gap: 1.6rem;
    margin: 0 0.5rem;
  }

  .search-row {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
  }
`;

export const FilterInput = styled.select`
  flex: 1;
  padding: 0.5rem;
  border: 1px solid ${theme.colors.primary};
  border-radius: 5px;
`;

export const SearchContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
  width: 100%;
  max-width: 1200px;
  margin: 0 0.5rem;
`;
  
  export const SearchInput = styled.input`
  flex: 7;
  padding: 0.5rem;
  width: 100%;
  border: 1px solid ${theme.colors.primary};
  border-radius: 5px;
  font-size: 1rem;
  margin-right: 1rem;
`;

export const FilterButton = styled.button`
  flex: 2;
  background-color: ${theme.colors.primary};
  color: ${theme.colors.onPrimaryContainer};
  font-weight: bold;
  font-size: 0.9rem;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  &:hover {
    background-color: ${theme.colors.primaryContainer};
  }
  &:active {
    background-color: ${theme.colors.primary};
    transform: scale(0.98);
    transition: transform 0.3s ease;
  }
`;