import { useNavigate, useLocation } from "react-router-dom";
import { HamburgerIcon, Lista, ListItem, Navbar } from "./Barra";
import { useAuthContext } from "../../hooks/useAuth";
import Heading from "../utils/Heading";
import { FaCircleUser } from "react-icons/fa6";
import { useEffect, useState } from "react";

const ONGS_ADMIN = import.meta.env.VITE_ONGS_ADMIN;

interface HeaderProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const Header: React.FC<HeaderProps> = ({ isOpen, setIsOpen }) => {
  const navigate = useNavigate();
  // Utiliza o location para definir em qual página está para estilizar
  const location = useLocation();
  const { user, dispatch } = useAuthContext();

  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);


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
      >
        <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
          <Heading size="large" color="primary" onClick={() => {
            navigate("/");
          }}>Adotaê</Heading>
          {(user && ONGS_ADMIN.includes(user.uuid)) &&
            <div
              style={{ cursor: "pointer" }}
              onClick={() => {
                navigate("/authorize_ongs");
              }}
            > Aceitar ONGs</div>}
        </div>
      </div>
      <HamburgerIcon onClick={() => setIsOpen(!isOpen)}>
        <div></div>
        <div></div>
        <div></div>
      </HamburgerIcon>
      {user ? (
        <>
          {isMobile && (
            <div
              style={{
                position: "absolute",
                top: "20px",
                left: "20px",
                cursor: "pointer",
              }}
              onClick={() => {
                navigate(`/profile`);
              }}
            >
              <FaCircleUser size={30} />
            </div>
          )}
          <Lista $isOpen={isOpen}>
            <ListItem
              $active={location.pathname === `/${user.uuid}/editar-pet`}
              onClick={() => {
                setIsOpen(false);
                navigate(`${user.uuid}/editar-pet`);
              }}
            >
              Meus Pets
            </ListItem>
            <ListItem
              $active={location.pathname === `/blog`}
              onClick={() => {
                setIsOpen(false);
                navigate("blog");
              }}
            >
              Blog
            </ListItem>
            <ListItem
              $active={location.pathname === `/${user.uuid}/editar-post`}
              onClick={() => {
                setIsOpen(false);
                navigate(`${user.uuid}/editar-post`);
              }}
            >
              Meus Posts
            </ListItem>
            <ListItem
              $active={false} onClick={handleLogout}>Sair</ListItem>
            {!isMobile && (
              <ListItem style={{ padding: 0, margin: "0", display: "flex", alignItems: "center", justifyContent: "center" }}
                $active={location.pathname === `/profile`}
                onClick={() => {
                  setIsOpen(false);
                  navigate(`/profile`);
                }}
              >
                <FaCircleUser size={30} />
              </ListItem>)}
          </Lista>
        </>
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
    </Navbar >
  );
}


export default Header;