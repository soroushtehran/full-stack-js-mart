import AddProduct from "../pages/Admin/AddProduct";
import AdminLayout from "../pages/Admin/AdminLayout";
import Dashboard from "../pages/Admin/Dashboard";
import Products from "../pages/Admin/Products";
import CartPage from "../pages/Cart/CartPage";
import Home from "../pages/Home/Home";
import Login from "../pages/Login/Login";
import ProductDetails from "../pages/ProductDetails";
import Signup from "../pages/Signup/Signup";


const routes = [
    { path: "/", element: <Home /> },
    { path: "/product/:id", element: <ProductDetails /> },
    { path: "/cart", element: <CartPage />, },
    { path: "/login", element: <Login />, },
    { path: "/signup", element: <Signup />, },
    {
        path: "/admin",
        element: <AdminLayout />,
        children: [
            { index: true, element: <Dashboard /> },
            { path: 'products', element: <Products /> },
            { path: 'add-product', element: <AddProduct /> },
        ],
    }
];

export default routes;