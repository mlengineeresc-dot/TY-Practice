import { createBrowserRouter } from "react-router-dom";
import React, { Suspense } from "react";
import MainLayout from "../Layout/MainLayout";
import Home from "../Pages/Home";
import About from "../Pages/About";
import Products from "../Pages/Products";
import Contact from "../Pages/Contact";
import ProductDetails from "../Pages/ProductDetails";

let LazyLoading = React.lazy(() => import("../Pages/Products"));

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/products",
        element: (
          <Suspense fallback={<p>Loading.....</p>}>
            <LazyLoading />
          </Suspense>
        ),
      },
      {
        path: "/products/:id",
        element: <ProductDetails />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
    ],
  },
]);
