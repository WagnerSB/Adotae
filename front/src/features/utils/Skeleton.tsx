'use client';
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
  border-radius: ${(props) => props.$ownerState.variant === 'circular' ? '50%' : '6px'};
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

const Skeleton = React.forwardRef(function Skeleton(props, ref) {
  const {
    className,
    component = 'span',
    animation = 'pulse',
    variant = 'rectangular',
    loading = true,
    width,
    height,
    children,
    ...other
  } = props;

  const ownerState = { ...props, animation, variant, width, height };

  return loading ? (
    <SkeletonRoot $ownerState={ownerState} ref={ref} {...other} className={className}>
      {children}
    </SkeletonRoot>
  ) : (
    <>{children}</>
  );
});

Skeleton.propTypes = {
  animation: PropTypes.oneOf(['pulse', 'wave', false]),
  children: PropTypes.node,
  className: PropTypes.string,
  component: PropTypes.elementType,
  width: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  height: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  variant: PropTypes.oneOf(['circular', 'rectangular', 'text']),
  loading: PropTypes.bool,
};

Skeleton.defaultProps = {
  animation: 'pulse',
  variant: 'rectangular',
  loading: true,
};

export default Skeleton;
