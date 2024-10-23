import React, { useState } from "react";
import styled from "styled-components";
import { theme } from "./theme";
import { getColor } from "./themeUtils";

interface CardProps {
  color?: keyof typeof theme.colors;
  children: React.ReactNode;
  
}

const StyledCard = styled.div<CardProps>`
  background-color: ${(props) => getColor(props.color)};
  margin: 1rem 0;
  border:${theme.borders.rounded};
  padding: 1rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  transition: box-shadow 0.3s ease; 

  &:hover {
    box-shadow: ${theme.shadows.level2};
  }

  &:active {
    box-shadow: ${theme.shadows.level5};
  }
`;

export default function Card({ color, children, ...props }: CardProps) {
  return (
    <StyledCard color={color} {...props}>
      {children}
    </StyledCard>
  );
}

