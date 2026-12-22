import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Home from './components/Home';
import MovieDetails from './components/ui/MovieDetails'
import Layout from './components/Layout';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {index: true, element: <Home /> },
      {path: ':imdbID', element: <MovieDetails /> },
    ],
  },
])

const App = () => <RouterProvider router={router} />

export default App;
