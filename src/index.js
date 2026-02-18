import React from 'react';
import ReactDOM from 'react-dom/client';
import '../node_modules/bootstrap/dist/css/bootstrap.min.css'
import '../node_modules/bootstrap/dist/js/bootstrap.min.js'
import '../node_modules/bootstrap-icons/font/bootstrap-icons.min.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import App from './App.jsx';
import Home from './components/Home.jsx';
import User from './components/User.jsx';
import Contact from './components/Contact.jsx';
import UserDetails from './components/UserDetails.jsx';

let myRotes=createBrowserRouter([
    {
        path:"/",
        element:<App/>,
        children:[
            {element:<Home/>,index:true},
            {path:"/user",element:<User/>},
            {path:"/contact",element:<Contact/>},
            {path:"/user/:id",element:<UserDetails/>}
        ]
    }
])



const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
<RouterProvider router={myRotes}/>
);

