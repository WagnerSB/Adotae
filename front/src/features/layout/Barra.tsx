import styled from "styled-components";

export  const Barra = styled.div`
  background-color: white;
  color: #2b5600;
  width: "100%";
  padding: 2%;
  display: flex;
  justify-content: space-between;
`;

// export const Lista = styled.ul`
//   display: flex;
//   flex-direction: column;
//   list-style: none;

// `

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
    background-color: aliceblue;
    width: 100%;
  }
`;

// Estilos para os itens da lista (li)
export const ListItem = styled.li`
  padding: 10px 20px;
  cursor: pointer;

  &:hover {
    background-color: #ddd;
  }

  @media (max-width: 768px) {
    padding: 15px 0;
    text-align: center;
  }
`;

// Estilos para o ícone do menu hamburguer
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
  justify-content: space-between;
  padding: 2%;
  background-color: white;
  color: #2b5600;
`;