import styled from "styled-components";
import { theme } from "../utils/theme";

interface ListaProps {
  $isOpen: boolean;
}

export const Lista = styled.ul<ListaProps>`
  display: flex;
  flex-direction: row;
  list-style: none;
  padding: 0;
  margin: 0;
  background-color: transparent;

  @media (max-width: 768px) {
    display: ${(props) => (props.$isOpen ? "block" : "none")};
    position: absolute;
    top: 70px;
    left: 0;
    background-color: ${theme.colors.onPrimaryContainer};
    width: 100%;
    z-index: 1;
  }
`;

interface ListItemProps {
  $active: boolean;
}

export const ListItem = styled.li<ListItemProps>`
  margin: 1rem;
  color: ${theme.colors.onPrimary};
  background-color: transparent;
  cursor: pointer;
  font-weight: ${(props) => (props.$active ? "bold" : "normal")};
  border-bottom: ${(props) => (props.$active ? `3px solid ${theme.colors.subYellow}` : "none")};

  &:hover {
    text-shadow: ${theme.shadows.level5};
  }

  @media (max-width: 768px) {
    background-color: ${theme.colors.onPrimaryContainer};
    color: ${theme.colors.onPrimary};
    padding: 15px 0;
    text-align: center;
  }
`;

export const HamburgerIcon = styled.div`
  display: none;
  cursor: pointer;
  background-color: transparent;

  @media (max-width: 768px) {
    display: block;
    position: absolute;
    top: 10px;
    right: 20px;
  }

  div {
    width: 25px;
    height: 3px;
    background-color: ${theme.colors.onPrimary};
    margin: 5px 0;
    transition: 0.4s;
  }
`;

export const Navbar = styled.nav`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-around;
  padding: 0.1rem;
  background-color: ${theme.colors.onPrimaryContainer};
  color: ${theme.colors.onPrimary};
`;

export const BackgroundModal = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;  
  background-color: ${theme.colors.surface};
  border: ${theme.borders.rounded};
  border-width: 0px;
  flex-grow: 1;
  
  @media (min-width: 768px) {
    margin: 2rem;
  }
`;