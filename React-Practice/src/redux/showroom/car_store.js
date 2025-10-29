import { createStore } from "redux";
import { carsReducer } from "./carsReducer";
const car_store = createStore(carsReducer);
export default car_store;
