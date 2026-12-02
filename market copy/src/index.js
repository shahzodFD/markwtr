import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import App from './App';
import ErrorPage from './pages/ErrorPage';
import Login from './pages/Login';
import RegisterPage from './pages/RegisterPage';
import Userpage from './pages/Userpage';
import AdminPage from './pages/AdminPage';
import AllUsersPage from './pages/AllUsersPage';
import ProductPage from './pages/ProductPage';
import Category from './pages/Category';
import Pdppage from './pages/Pdppage';
import OneProduct from './component/OneProduct';
import PLPPAGE from './pages/PLPPAGE';


const myRouter = createBrowserRouter([{
  path:"/",
  element:<App />,
  errorElement:<ErrorPage/>,
  children:[
    {
      path:"/",
      element:<Login />
    },
    {
      path:"/register",
      element:<RegisterPage />
    },
    {
      path:"/user/:userID",
      element:<Userpage />
    },
    {
   path:"/admin/:adminID",
    element:<AdminPage />,
    },
    {
      path:"/users",
      element:<AllUsersPage />
    },
    {
      path:"/product",
      element:<ProductPage />
    },
    {
      path:"/category",
      element:<Category />
    },
    {
      path:"/pdp",
      element:<Pdppage />
    },
    {
      path:"/pdp/:productId",
      element:<PLPPAGE/>
    },
    {
      path:"/product/:productID",
      element:<OneProduct />
    }

  ]
}]);



const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
   <RouterProvider router={myRouter} />
  </React.StrictMode>
);


