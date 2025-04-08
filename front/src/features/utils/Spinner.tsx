import React from 'react';
import styled, { keyframes } from 'styled-components';

// Animação de rotação do círculo
const spin = keyframes`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`;

// Estilo do contêiner
const LoadingContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
`;


const LoadingCircle = styled.div`
  border: 5px solid #f3f3f3; /* Cor do fundo do círculo */
  border-top: 5px solid #3498db; /* Cor do topo do círculo */
  border-radius: 50%; /* Torna o elemento redondo */
  width: 50px; /* Largura do círculo */
  height: 50px; /* Altura do círculo */
  animation: ${spin} 1s linear infinite; /* Aplica a animação de rotação */
`;

const Spinner = () => {
  return (
    <LoadingContainer>
      <LoadingCircle />
    </LoadingContainer>
  );
};

export default Spinner;
