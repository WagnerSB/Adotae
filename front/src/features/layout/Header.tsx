import { useState } from "react";
import {  HamburgerIcon, Lista, ListItem, Navbar } from "./Barra";
import { useNavigate } from "react-router-dom";
import Typography from "../utils/Typography";
import { useAuthContext } from "../../hooks/useAuth";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const {user} = useAuthContext()
  console.log('object :>> ', user);
  
  return (
    <Navbar>
      <div onClick={() => {
        navigate("/")
        setIsOpen(false)
      }} style={{cursor:'pointer'}}>
        <Typography color="primary">Adote um Pet</Typography>
      </div>

      <HamburgerIcon onClick={() => setIsOpen(!isOpen)}>
        <div></div>
        <div></div>
        <div></div>
      </HamburgerIcon>
        {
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
        }
    </Navbar>
  );
}
