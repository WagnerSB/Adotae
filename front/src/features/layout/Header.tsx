import { useState } from "react";
import { HamburgerIcon, Lista, ListItem, Navbar } from "./Barra";
import { useNavigate } from "react-router-dom";
import Typography from "../utils/Typography";
import { useAuthContext } from "../../hooks/useAuth";

export default function Header({isOpen, setIsOpen}) {
  
  const navigate = useNavigate();
  const { user, dispatch } = useAuthContext();

  
  return (
    <Navbar>
      <div
        onClick={() => {
          navigate("/");
          setIsOpen(false);
        }}
        style={{ cursor: "pointer" }}
      >
        <Typography color="primary" size="xlarge">Adote um Pet</Typography>
      </div>

      <HamburgerIcon onClick={() => setIsOpen(!isOpen)}>
        <div></div>
        <div></div>
        <div></div>
      </HamburgerIcon>
      {user ? (
        <Lista isOpen={isOpen}>
          <ListItem
            onClick={() => {
              setIsOpen(false);
              navigate("ong");
            }}
          >
            Meus pets
          </ListItem>
          <ListItem onClick={() => setIsOpen(false)}>Blog</ListItem>
          <ListItem
            onClick={() => {
              dispatch({ type: "LOGOUT" });
              setIsOpen(false);
              navigate("/");
            }}
          >
            Sair
          </ListItem>
        </Lista>
      ) : (
        <Lista isOpen={isOpen}>
          <ListItem onClick={() => setIsOpen(false)}>Quem somos</ListItem>
          <ListItem onClick={() => setIsOpen(false)}>Quero adotar</ListItem>
          <ListItem onClick={() => setIsOpen(false)}>Quero ajudar</ListItem>
          <ListItem onClick={() => setIsOpen(false)}>Blog</ListItem>
          <ListItem
            onClick={() => {
              navigate("signin");
              setIsOpen(false);
            }}
          >
            Sou ONG
          </ListItem>
        </Lista>
      )}
    </Navbar>
  );
}
