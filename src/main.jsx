// import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from 'react-router-dom'
import { RouterProvider } from 'react-router';
import Help from './components/Help.jsx';
import Signin from './components/Signin.jsx';
import Cart from './components/Cart.jsx';
import Offers from './components/Offers.jsx';
import Body from './components/Body.jsx';
import Error from './components/Error.jsx';
// import RestaurantDetails from './components/RestaurantDetails.jsx';

const appRouter=createBrowserRouter([
  {
    path: '/',
    element: <App/>,
    errorElement:<Error/>,
    children:[
      {
        path: '/',
        element: <Body/>
      },
      {
        path: '/offers',
        element: <Offers/>
      },{
        path: '/help',
        element: <Help/>
      },{
        path: '/signin',
        element: <Signin/>
      },{
        path: '/cart',
        element: <Cart/>
      },
      // {
      //   path: '/restaurant/:id',
      //   element: <RestaurantDetails/>
      // }
    ]
  }
]);
createRoot(document.getElementById('root')).render(
  <RouterProvider router={appRouter}>
    <App />
  </RouterProvider>
)
