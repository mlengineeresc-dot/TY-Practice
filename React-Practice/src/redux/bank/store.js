import { createStore } from "redux";
import { balanceReducer } from "./balanceReducer";
const store = createStore(balanceReducer);
export default store;
