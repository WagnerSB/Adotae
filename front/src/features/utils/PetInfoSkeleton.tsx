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
`;

// Skeleton para o texto do nome
const SkeletonText = styled(SkeletonRoot)`
  height: 2.5rem;
  margin-bottom: 1rem;
  width: 16rem;
`;

// Skeleton para o texto secundário (espécie, sexo, porte)
const SkeletonSubText = styled(SkeletonRoot)`
  height: 1.3rem;
  margin-bottom: 1.7rem;
  width: 12rem;
`;

// Skeleton para a localização e ONG (com ícones)
const SkeletonIconText = styled(SkeletonRoot)`
  height: 1.5rem;
  margin-bottom: 0.6rem;
  width: 9rem;
`;

// Skeleton para a descrição do pet
const SkeletonDescription = styled(SkeletonRoot)`
  height: 3rem;
  margin-bottom: 1rem;
  width: 90%;
`;

// Skeleton para as tags
const SkeletonTag = styled(SkeletonRoot)`
  height: 2rem;
  margin-bottom: 0.5rem;
  width: 7rem;
  margin-right: 0.5rem;
  border-radius: 5px;
`;

// Skeleton para o botão
const SkeletonButton = styled(SkeletonRoot)`
  height: 2.5rem;
  width: 96%;
  margin-top: 1rem;
`;

// Componente Skeleton para os dados do pet
const PetInfoSkeletonCard = ({ loading }) => {
  return (
    <div style={{ padding: '0.75rem', backgroundColor: '#f9f9f9', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)' }}>
      {/* Nome */}
      <SkeletonText $ownerState={{ animation: 'pulse', loading }} />
      
      {/* Detalhes secundários (espécie, sexo, porte) */}
      <SkeletonSubText $ownerState={{ animation: 'pulse', loading }} />

      {/* Localização */}
      <SkeletonIconText $ownerState={{ animation: 'pulse', loading }} />

      {/* ONG */}
      <SkeletonIconText $ownerState={{ animation: 'pulse', loading }} />

      <SkeletonSubText $ownerState={{ animation: 'pulse', loading }} style={{'marginTop': '25px'}}/>
      {/* Descrição */}
      <SkeletonDescription $ownerState={{ animation: 'pulse', loading }} />

      {/* Tags */}
      <div style={{ display: 'flex', flexWrap: 'wrap' }}>
        {Array(3).fill().map((_, index) => (
          <SkeletonTag key={index} $ownerState={{ animation: 'pulse', loading }} />
        ))}
      </div>

      {/* Botão "Quero Adotar" */}
      <SkeletonButton $ownerState={{ animation: 'pulse', loading }} />
    </div>
  );
};

// Usando o Skeleton no seu componente
const PetInfoSkeleton = () => {
  return <PetInfoSkeletonCard loading={true} />;
};

export default PetInfoSkeleton;