import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
// import Pet from './features/pets/Pet.tsx'
import Layout from "./features/layout/Layout";
import Blog from "./features/blog/Blog";
import PetPage from "./features/pets/PetsPage";
import SignUp from "./features/Auth/SignUp";
import SignIn from "./features/Auth/SignIn";
import { useAuthContext } from "./hooks/useAuth";
import Main from "./features/LoggedArea/Main";
import AddPet from "./features/LoggedArea/AddPet";
import EditPet from "./features/LoggedArea/EditPet";
import PetInfo from "./features/pets/PetInfo";
import OngPetsPage from "./features/pets/OngPetPage";

import QuemSomos from "./features/About/QuemSomos";
import QueroAjudar from "./features/About/QueroAjudar";

function App() {
  //document.body.style.backgroundColor = '#eef6e2';
  const { user } = useAuthContext();
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        { path: "/", element: <PetPage /> },
        { path: "signup", element: !user ? <SignUp /> : <PetPage/> },

        { path: "signin", element: <SignIn /> },

        { path: "/blog", element: <Blog /> },
        { path: "/:uuid", element: <Main /> },
        { path: "/:uuid/novo-pet", element: <AddPet /> },
        { path: "/:uuid/editar-pet/:petuuid/pet", element: <EditPet /> },
        { path: "/:uuid/editar-pet", element: <OngPetsPage /> },
        {path: "/:uuid/pet", element: <PetInfo/>},

        {path: "/quemsomos", element: <QuemSomos />},
        {path: "/queroajudar", element: <QueroAjudar />},
        
      ],
    },
  ]);

  console.log("Rotas configuradas:", <RouterProvider router={router} />); // Ver o que foi configurado
  return <RouterProvider router={router} />;
}

export default App;
