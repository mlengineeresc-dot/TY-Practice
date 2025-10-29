const initialvalue = { balance: 1000, message: "" };

export const balanceReducer = (state = initialvalue, action) => {
  switch (action.type) {
    case "withdrawl": {
      if (state.balance > action.payload)
        return {
          ...state,
          balance: state.balance - action.payload,
          message: "",
        };
      else
        return {
          ...state,
          message: "Low Balance!",
        };
    }
    case "deposit": {
      return {
        ...state,
        balance: state.balance + action.payload,
        message: "",
      };
    }
    default:
      return state;
  }
};
