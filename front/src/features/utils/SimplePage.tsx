import React from "react";
import styled from "styled-components";
import { theme } from "./theme";
import { getColor } from "./themeUtils";
import Typography from "./Typography";
import { ArrowLeftCircleIcon } from "@heroicons/react/24/outline";
import { useNavigate } from "react-router-dom";
import Heading from "./Heading";

interface SimplePage {
  title?: string;
  children?: React.ReactNode;
}

const StyledSimplePage = styled.div<SimplePage>`
  background-color: ${theme.colors.onPrimaryContainer};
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

export default function SimplePage({
  color,
  children,
  title,
  ...props
}: SimplePage) {
  const navigate = useNavigate();
  return (
     <StyledSimplePage color={color} {...props}>
      <StyledDiv>
        <div
          style={{
            display: "flex",
            justifyContent: "flex-start",
            alignItems: "center", // Centraliza verticalmente os itens
            gap: "1rem",
            marginBottom: theme.sizes.xsmall,
            border: theme.borders.rounded,
          }}
        >
          
          <BackButton onClick={() => navigate("..", { relative: "path" })}>
            <ArrowLeftCircleIcon
              height={theme.sizes.xxlarge}
              color={theme.colors.onPrimary}
            />
          </BackButton>

          <Heading margin="small" font="secondary" size="xlarge" color="onPrimary">
            {title}
          </Heading>
        </div>
        <hr></hr>
        {children}
      </StyledDiv>
    </StyledSimplePage>
  );
}
