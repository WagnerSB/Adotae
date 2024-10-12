
import { Outlet } from "react-router-dom";
import Header from "./Header";
import { createGlobalStyle } from "styled-components";
import { BackgroundModal } from "./Barra";

const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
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
  return (
    <>
      <GlobalStyle/>
      <Header></Header>
      <BackgroundModal>
        <Outlet />
      </BackgroundModal>
    </>
  );
}
