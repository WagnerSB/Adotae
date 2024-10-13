
import React from "react";
import styled from "styled-components";
import { theme } from "./theme";
import { getColor } from "./themeUtils";
import Typography from "./Typography";
import { ArrowLeftCircleIcon } from "@heroicons/react/24/outline";
import { useNavigate } from "react-router-dom";

interface SimplePage {
  title?: string;
  children?: React.ReactNode;
}

const StyledSimplePage = styled.div<SimplePage>`
  background-color: ${ theme.colors.background} ;
  width: 100%;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  align-items: left;
  justify-content: center;
  border-radius: 10px;
  box-shadow: ${(props) => theme.shadows.level1};
`;

const BackButton = styled.button`
  background: none;
  border: none;
  padding: 0;
  font: inherit;
  color: inherit;
  cursor: pointer;

  @media (min-width: 768px) {
    display: block;
  }

  @media (max-width: 768px) {
    display: none;
  }
`;

const StyledDiv = styled.div`
  @media (min-width: 768px) {
    margin: 0 4rem;
  }
  @media (max-width: 768px) {
    margin: none;
  }
`;

export default function SimplePage({ color, children, title, ...props }: SimplePage) {
  const navigate = useNavigate()
  return (
    <StyledSimplePage color={color} {...props}>
      <div
        style={{
          display: "flex",
          justifyContent: "flex-start",
          alignItems: "center",
          gap: '1rem'
        }}
      >
        <BackButton onClick={() => navigate('..', { relative:"path"})}>

        <ArrowLeftCircleIcon height={theme.sizes.xlarge} color={theme.colors.primary} />
        </BackButton>
        
        <Typography size="xlarge" color="primary" font="secondary" >
          {title}
        </Typography>
      </div>
      <StyledDiv >
      {children}
      </StyledDiv>
    </StyledSimplePage>
  );
}
