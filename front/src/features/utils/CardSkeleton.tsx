import React from 'react';
import styled, { keyframes, css } from 'styled-components';
import PropTypes from 'prop-types';

// Animação de pulsação (Pulse)
const pulseKeyframe = keyframes`
  0% {
    opacity: 1;
  }
  50% {
    opacity: 0.8;
    background: var(--pulse-bg);
  }
  100% {
    opacity: 1;
  }
`;

// Animação de onda (Wave)
const waveKeyframe = keyframes`
  0% {
    transform: translateX(-100%);
  }

  50% {
    transform: translateX(100%);
  }

  100% {
    transform: translateX(100%);
  }
`;

// Estilos do Skeleton
const SkeletonRoot = styled.span<{ $ownerState: any }>`
  display: block;
  position: relative;
  background-color: #e0e0e0;
  border-radius: ${(props) => (props.$ownerState.variant === 'circular' ? '50%' : '6px')};
  overflow: hidden;
  width: ${(props) => props.$ownerState.width || '100%'};
  height: ${(props) => props.$ownerState.height || '1rem'};
  color: transparent;
  
  ${(props) => props.$ownerState.animation === 'pulse' && css`
    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      z-index: 1;
      animation: ${pulseKeyframe} 2s ease-in-out infinite;
      background: #ccc;
    }
  `}
  
  ${(props) => props.$ownerState.animation === 'wave' && css`
    background: #ccc;
    &::after {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      z-index: 1;
      animation: ${waveKeyframe} 1.6s linear infinite;
      background: linear-gradient(90deg, transparent, rgba(0, 0, 0, 0.1), transparent);
    }
  `}
`;

// Estilos para o card de pet
const SkeletonCardWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: left;
  width: 220px;
  height: 295.8px;
  background-color: white;
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  @media (max-width: 768px) {
    margin-bottom: 1.4rem;
  }

`;

const SkeletonImage = styled(SkeletonRoot)`
  width: 220px;
  height: 220px;
  border-radius: 10px 10px 0 0;
  margin-bottom: 15px;
`;

const SkeletonText = styled(SkeletonRoot)`
  width: 80%;
  height: 1.2rem;
  margin-bottom: 10px;
`;


// Componente Skeleton
const CardSkeleton = ({ loading }) => {
  return (
    <SkeletonCardWrapper>
      <SkeletonImage $ownerState={{ animation: 'pulse', variant: 'rectangular', loading }} />
      <SkeletonText $ownerState={{ animation: 'pulse', loading }} style={{ marginLeft: "1rem", width: "70%" }} />
      <SkeletonText $ownerState={{ animation: 'pulse', loading }} style={{ marginLeft: "1rem", height: '15px', width: "40%" }} /> 
    </SkeletonCardWrapper>
  );
};

// Usando o Skeleton no seu componente
const PetCardSkeleton = () => {
  return <CardSkeleton loading={true} />;
};

export default PetCardSkeleton;
