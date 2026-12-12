import AboutUs from "./pages/AboutUs";
import Deals from "./pages/Deals";
import Contact from "./pages/Contact";
import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Products from "./pages/Products";


const router = createBrowserRouter([
    {
        path: '/',
        element: <App />,
        children: [
            { path: "contact", element: <Contact /> },
            { path: "deals", element: <Deals /> },
            { path: "about", element: <AboutUs /> },
            {
                index: true,
                element: <Home />
            },
            {
                path: 'cart',
                element: <Cart />
            },
            {
                path: 'login',
                element: <Login />
            },
            {
                path: 'register',
                element: <Register />
            },
            {
                path: 'products',
                element: <Products />
            }
        ]
    }
]);

export default router;
