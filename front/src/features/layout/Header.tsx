import React, { useState } from 'react'
import { Barra, HamburgerIcon, Lista, ListItem, Navbar } from './Barra'




export default function Header() {

  const [isOpen, setIsOpen] = useState(false);

  return (
    <Navbar>
      <h1>Adote um Pet</h1>
      <HamburgerIcon onClick={() => setIsOpen(!isOpen)}>
        <div></div>
        <div></div>
        <div></div>
      </HamburgerIcon>
      <Lista isOpen={isOpen}>
        <ListItem>Quem somos</ListItem>
        <ListItem>Quero adotar</ListItem>
        <ListItem>Quero ajudar</ListItem>
        <ListItem>Blog</ListItem>
        <ListItem>Sou ONG</ListItem>
      </Lista>
    </Navbar>
  );
}

