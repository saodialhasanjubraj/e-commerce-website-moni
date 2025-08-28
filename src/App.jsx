import "./App.css";
import SinglePage from "./layout/components/SinglePage";
import About from "./pages/About";
import Home from "./pages/Home";
import { createBrowserRouter, RouterProvider } from "react-router";
import Product from "./pages/Product";
import Login from "./pages/Login";
function App() {
  const router_side = createBrowserRouter([
    {
      path: "/",
      element: <SinglePage />,
      children: [
        { path: "/", element: <Home /> },
        { path: "/about", element: <About /> },
        { path: "/product", element: <Product /> },
        { path: "/login", element: <Login /> },
      ],
    },
  ]);

  return (
    <>
      <div className="w-full max-w-[1200px] m-auto mt-5">
        <RouterProvider router={router_side} />
      </div>
    </>
  );
}

export default App;
