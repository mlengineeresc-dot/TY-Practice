import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../LayoutPract/MainLayout";
import HomePrac from "../Pages/HomePrac";
import AboutPrac from "../Pages/AboutPrac";

export const rout = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        path: "/",
        element: <HomePrac />,
      },
      {
        path: "/about",
        element: <AboutPrac />,
      },
    ],
  },
]);
