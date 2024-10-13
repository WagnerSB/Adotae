import styled from "styled-components";
import { theme } from "../utils/theme";

export  const Barra = styled.div`
  background-color: white;
  color: #2b5600;
  width: "100%";
  padding: 2%;
  display: flex;
  justify-content: center;

`;

interface ListaProps{
  isOpen: boolean;
}

export const Lista = styled.ul<ListaProps>`
  display: flex;
  flex-direction: row;
  list-style: none;
  padding: 0;
  margin: 0;

  @media (max-width: 768px) {
    display: ${(props) => (props.isOpen ? "block" : "none")};
    position: absolute;
    top: 50px;
    left: 0;
    background-color: ${theme.colors.accent};
    width: 100%;
  }
`;

export const ListItem = styled.li`
  margin: 1rem;
  background-color: ${theme.colors.background};
  cursor: pointer;

  &:hover {
    text-shadow: ${theme.shadows.level5};
  }

  @media (max-width: 768px) {
    padding: 15px 0;
    text-align: center;
  }
`;




export const HamburgerIcon = styled.div`
  display: none;
  cursor: pointer;

  @media (max-width: 768px) {
    display: block;
    position: absolute;
    top: 10px;
    right: 20px;
  }

  div {
    width: 25px;
    height: 3px;
    background-color: black;
    margin: 5px 0;
    transition: 0.4s;
  }
`;

export const Navbar = styled.nav`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-around;
  padding: 2%;
  background-color: ${theme.colors.background};
  color: ${theme.colors.primary};
  box-shadow: ${(props) => theme.shadows.level1};
  
`;
export const BackgroundModal = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;

  @media (min-width: 768px) {
    margin: 2rem;
}
`;

