import React from 'react';
import styled, { keyframes, css } from 'styled-components';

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

  ${(props) =>
    props.$ownerState.animation === 'pulse' &&
    css`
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

  ${(props) =>
    props.$ownerState.animation === 'wave' &&
    css`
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

// Skeleton para a imagem grande
const SkeletonLargeImage = styled(SkeletonRoot)`
  width: 100%;
  height: 325px;
  border-radius: 10px;
  margin-bottom: 7px;
`;

// Skeleton para as imagens menores
const SkeletonSmallImage = styled(SkeletonRoot)`
  width: 5rem;
  height: 5rem; // Tamanho fixo da imagem menor (aspect-ratio: 1)
  border-radius: 10px;
  margin-right: 10px;
  margin-bottom: 10px;
`;

// Componente Skeleton de Card com Imagens
const PetImageSkeleton = ({ loading }) => {
  return (
    <div style={{ width: '520px', padding: '10px' }}>
      {/* Imagem Grande */}
      <SkeletonLargeImage $ownerState={{ animation: 'pulse', variant: 'rectangular', loading }} />

      {/* Imagens Menores */}
      <div style={{ display: 'flex', flexWrap: 'wrap' }}>
        {Array(5).fill().map((_, index) => (
          <SkeletonSmallImage key={index} $ownerState={{ animation: 'pulse', variant: 'rectangular', loading }} />
        ))}
      </div>
    </div>
  );
};

// Usando o Skeleton no seu componente
const PetImageInfoSkeleton = () => {
  return <PetImageSkeleton loading={true} />;
};

export default PetImageInfoSkeleton;