
import { Outlet } from "react-router-dom";
import Header from "./Header";
import { createGlobalStyle } from "styled-components";
import { BackgroundModal } from "./Barra";
import { theme } from "../utils/theme";
import { useState } from "react";

const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: ${theme.fonts.primary};
    
  }

  body {
    font-family: 'Arial', sans-serif;
    background-color: #f0f0f0;
    color: #333;
  }

  a {
    text-decoration: none;
    color: inherit;
  }
`;

export default function Layout() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <GlobalStyle/>
      <Header isOpen={isOpen} setIsOpen={setIsOpen}></Header>
      <BackgroundModal onClick={()=>setIsOpen(false)}>
        <Outlet />
      </BackgroundModal>
    </>
  );
}
