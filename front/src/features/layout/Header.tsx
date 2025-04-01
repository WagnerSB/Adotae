import { useNavigate, useLocation } from "react-router-dom";
import { HamburgerIcon, Lista, ListItem, Navbar } from "./Barra";
import { useAuthContext } from "../../hooks/useAuth";
import Heading from "../utils/Heading";


interface HeaderProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean)=> void;
}

const Header: React.FC<HeaderProps> = ({ isOpen, setIsOpen }) => {
  const navigate = useNavigate();
  // Utiliza o location para definir em qual página está para estilizar
  const location = useLocation();
  const { user, dispatch } = useAuthContext();

  const handleLogout = () => {
    // Remove user data from local storage
    localStorage.removeItem("user");
    // Dispatch LOGOUT action to set user to null
    dispatch({ type: "LOGOUT" });
    // Close the menu and navigate to the home page
    setIsOpen(false);
    navigate("/");
  };

  return (
    <Navbar>
      <div
        style={{ cursor: "pointer", backgroundColor: "transparent" }}
        onClick={() => {
          navigate("/");
        }}
      >
        <Heading size="large" color="primary">Adote um Pet</Heading>
      </div>
      <HamburgerIcon onClick={() => setIsOpen(!isOpen)}>
        <div></div>
        <div></div>
        <div></div>
      </HamburgerIcon>
      {user ? (
        <Lista $isOpen={isOpen}>
          <ListItem
          $active = {location.pathname === `/${user.uuid}/editar-pet`}
            onClick={() => {
              setIsOpen(false);
              navigate(`${user.uuid}/editar-pet`);
            }}
          >
            Meus Pets
          </ListItem>
          <ListItem
          $active = {location.pathname === `/blog`}
            onClick={() => {
              setIsOpen(false);
              navigate("blog");
            }}
          >
            Blog
          </ListItem>
          <ListItem
          $active = {location.pathname === `/${user.uuid}/editar-post`}
            onClick={() => {
              setIsOpen(false);
              navigate(`${user.uuid}/editar-post`);
            }}
          >
            Meus Posts
          </ListItem>
          <ListItem 
          $active={false} onClick={handleLogout}>Sair</ListItem>
        </Lista>
      ) : (
        <Lista $isOpen={isOpen}>
          <ListItem
            $active={location.pathname === "/quemsomos"}
            onClick={() => {
              navigate("/quemsomos");
              setIsOpen(false);
            }}
          >
            Quem Somos
          </ListItem>
          <ListItem
            $active={location.pathname === "/"}
            onClick={() => {
              navigate("/");
              setIsOpen(false);
            }}
          >
            Quero Adotar
          </ListItem>
          <ListItem
            $active={location.pathname === "/queroajudar"}
            onClick={() => {
              navigate("/queroajudar");
              setIsOpen(false);
            }}
          >
            Quero Ajudar
          </ListItem>
          <ListItem
            $active={location.pathname === "/blog"}
            onClick={() => {
              navigate("/blog");
              setIsOpen(false);
            }}
          >
            Blog
          </ListItem>
          <ListItem
            $active={location.pathname === "/signin"}
            onClick={() => {
              navigate("/signin");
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


export default Header;