import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
// import Pet from './features/pets/Pet.tsx'
import { Pet } from './features/pets/Pet'

const router = createBrowserRouter([{path:'/', element: <Pet/>}])

function App() {
 return <RouterProvider router={router}/>
}

export default App
