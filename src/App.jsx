import './App.css';
import { HomePage } from './Pages/Home.jsx';
import {createBrowserRouter, RouterProvider} from 'react-router-dom';
import { Profiles } from './Pages/Profiles.jsx';
import { Profile } from './Pages/Profile.jsx';
import { NotFoundPage } from './Pages/NotFoundPage.jsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <HomePage/>,
    errorElement: <NotFoundPage/> //Esto aparecerá en cualquier momento en el que se use una URL inválida. Sería recomendable diseñar un componente para ello, aunque puede ser un simple elemento html.
  },
  {
    path: 'profiles',
    element: <Profiles/>,
    children: [ //Esto permite especificar otras rutas o componentes como hijos
      {
        path: "/profiles/:profileID", //Esto dice al router que será una URL dinámica, pues recibirá un parámetro (puede tener cualquier nombre)
        element: <Profile/>
      },
    ]
  },
  


])

function App() {

  return (
   <RouterProvider router={router}></RouterProvider>
  )
}

export default App
