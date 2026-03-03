import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";

import Layout from "./features/layout/Layout";
import Blog from "./features/blog/Blog";
import PetPage from "./features/pets/PetsPage";
import SignUp from "./features/Auth/SignUp";
import SignIn from "./features/Auth/SignIn";
import { useAuthContext } from "./hooks/useAuth";
import AddPet from "./features/LoggedArea/AddPet";
import EditPet from "./features/LoggedArea/EditPet";
import PetInfo from "./features/pets/PetInfo";
import OngPetsPage from "./features/pets/OngPetPage";

import QuemSomos from "./features/About/QuemSomos";
import QueroAjudar from "./features/About/QueroAjudar";
import AddBlogPost from "./features/blog/AddBlogPost";
import EditBlogPost from "./features/blog/EditBlogPost";
import OngBlog from "./features/blog/OngBlog";
import ViewPost from "./features/blog/ViewPost";

import ForgotPassword from "./features/Auth/ForgotPassword";
import ResetPassword from "./features/Auth/ResetPassword";
import ChangePassword from "./features/Auth/ChangePassword";

import ViewProfile from "./features/Profile/ViewProfile"
import Profile from "./features/LoggedArea/Profile";
import NotFound from "./features/NotFound";
import VerifyToken from "./features/Auth/VerifyToken";
import AuthorizeOngs from "./features/LoggedArea/AuthorizeOngs";


function App() {
  const { user } = useAuthContext();
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        { path: "/", element: <PetPage /> },
        { path: "signup", element: !user ? <SignUp /> : <PetPage /> },

        { path: "signin", element: <SignIn /> },

        { path: "/blog", element: <Blog /> },

        { path: "/:uuid/novo-pet", element: <VerifyToken><AddPet /></VerifyToken> },
        { path: "/:uuid/editar-pet/:petuuid/pet", element: <VerifyToken><EditPet /></VerifyToken> },
        { path: "/:uuid/editar-pet", element: <VerifyToken><OngPetsPage /></VerifyToken> },

        { path: "/:uuid/editar-post", element: <VerifyToken><OngBlog /></VerifyToken> },

        { path: "/:uuid/pet", element: <PetInfo /> },
        { path: "blog/visualizar-postagem/:id", element: <ViewPost /> },
        { path: "/:uuid/novo-post", element: <VerifyToken><AddBlogPost /></VerifyToken> },
        { path: "/:uuid/editar-post/:postUuid", element: <VerifyToken><EditBlogPost /></VerifyToken> },

        { path: "/quemsomos", element: <QuemSomos /> },
        { path: "/queroajudar", element: <QueroAjudar /> },
        { path: "/reset", element: <ForgotPassword /> },
        { path: "/reset_password", element: <ResetPassword /> },
        { path: "/change_password", element: <VerifyToken><ChangePassword /></VerifyToken> },
        { path: "/profile", element: !user ? <SignIn /> : <VerifyToken><Profile /></VerifyToken> },
        { path: "/view-profile/:uuid", element: <ViewProfile/>},
        { path: "/authorize_ongs", element: <VerifyToken><AuthorizeOngs /></VerifyToken> },
        { path: "*", element: <NotFound /> }

      ],
    },
  ]);

  return <RouterProvider router={router} />;
}

export default App;
