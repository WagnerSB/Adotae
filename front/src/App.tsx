import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
// import Pet from './features/pets/Pet.tsx'
import { Pet } from './features/pets/Pet'
import Layout from './features/layout/Layout'
import Blog from './features/blog/Blog'

const router = createBrowserRouter([{path:'/', element: <Layout/>, children:[{path:'/', element:<Pet/>}, {path:'/blog', element:<Blog/>}]}])

function App() {
 return <RouterProvider router={router}/>
}

export default App
