import React, { useState } from 'react'
import { Barra, HamburgerIcon, Lista, ListItem, Navbar } from './Barra'




export default function Header() {

  const [isOpen, setIsOpen] = useState(false);

  return (
    <Navbar>
      <h4>Adote</h4>
      <HamburgerIcon onClick={() => setIsOpen(!isOpen)}>
        <div></div>
        <div></div>
        <div></div>
      </HamburgerIcon>
      <Lista isOpen={isOpen}>
        <ListItem>Home</ListItem>
        <ListItem>Sobre</ListItem>
        <ListItem>Serviços</ListItem>
        <ListItem>Contato</ListItem>
      </Lista>
    </Navbar>
  );
}

