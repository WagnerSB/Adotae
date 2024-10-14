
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
    font-family: ${theme.fonts.primary};
  }

  body {
    font-family: ${theme.fonts.primary};
    background-color: none;
    color: ${theme.colors.onSurface};
    background-color: ${theme.colors.surfaceVariant};
    height: 100%;
    width: 100%;
    display: flex;
    flex-direction: column;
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
      <GlobalStyle />
      <body>
      <Header isOpen={isOpen} setIsOpen={setIsOpen}></Header>
      <BackgroundModal onClick={()=>setIsOpen(false)}>
        <Outlet />
      </BackgroundModal>
      </body>
    </>
  );
}
