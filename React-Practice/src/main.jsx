import { createRoot } from "react-dom/client";
import "./index.css";
// import { router } from "./Routing/routes/Routes";
// import { RouterProvider } from "react-router-dom";
// import MyWebsite from "./Tailwind_Prac/MyWebsite";
// import Registration from "./Forms/Registration";

// import ServeData from "./ExtensionsUI/context/UserContext";
// import MainUi from "./ExtensionsUI/Layout/MainUi";
// import { ThemeProvider } from "./ExtensionsUI/context/ThemeContext";
// import GetData from "./axios/components/GetData";
// import PostData from "./axios/components/PostData";
// import DeleteData from "./axios/components/DeleteData";
// import PutData from "./axios/components/PutData";
// import DisplayInTable from "../assignments/day1/DisplayInTable";
// import Form from "../assignments/day1/Form";

import { Provider } from "react-redux";
// import store from "./redux/store/store";
import store from "./redux/bank/store";
import Counter from "./redux/Components/Counter";
import Balance from "./redux/bank/Balance";
import car_store from "./redux/showroom/car_store";
import Cars from "./redux/showroom/Cars";

createRoot(document.getElementById("root")).render(
  <>
    {/* <GetData /> */}
    {/* <PostData /> */}
    {/* <DeleteData /> */}
    {/* <PutData /> */}
    {/* <DisplayInTable /> */}
    {/* <Form /> */}
    {/* <Registration /> */}
    {/* <RouterProvider router={router} /> */}
    {/* <MyWebsite /> */}
    {/* <ThemeProvider>
      <MainUi />
    </ThemeProvider> */}
    {/* <ServeData /> */}

    {/* <Provider store={store}>
      <Counter />
    </Provider> */}

    {/* <Provider store={store}>
      <Balance/>
    </Provider> */}

    <Provider store={car_store}>
      <Cars />
    </Provider>
  </>
);
