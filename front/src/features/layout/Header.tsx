import { useState } from "react";
import { HamburgerIcon, Lista, ListItem, Navbar } from "./Barra";
import { useNavigate } from "react-router-dom";
import Typography from "../utils/Typography";
import { useAuthContext } from "../../hooks/useAuth";
import Heading from "../utils/Heading";

export default function Header({ isOpen, setIsOpen }) {
  const navigate = useNavigate();
  const { user, dispatch } = useAuthContext();

  return (
    <Navbar>
      <div
        style={{ cursor: "pointer", backgroundColor:'transparent' }}
        onClick={() => {
          navigate("/");
        }}
      >
      <Heading size="large">Adote um Pet</Heading>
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
              navigate(`${user.uuid}`);
            }}
          >
            Meus Pets
          </ListItem>
          <ListItem onClick={() => {
              navigate("blog");
              setIsOpen(false);
            }}
          >
              Blog</ListItem>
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
          <ListItem onClick={() => {
              navigate("quemsomos");
              setIsOpen(false);
            }}
          >
              Quem Somos</ListItem>
          <ListItem onClick={() => setIsOpen(false)}>Quero Adotar</ListItem>
          <ListItem onClick={() => {
              navigate("queroajudar");
              setIsOpen(false);
            }}
          >
              Quero Ajudar</ListItem>
          <ListItem onClick={() => {
              navigate("blog");
              setIsOpen(false);
            }}
          >
              Blog</ListItem>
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
