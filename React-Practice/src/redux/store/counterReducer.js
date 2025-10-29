const init = { count: 0 };
export const counterReducer = (state = init, action) => {
  switch (action.type) {
    case "incr": {
      return { ...state, count: state.count + 1 };
    }
    case "decr": {
      return { ...state, count: state.count - 1 };
    }
    case "reset": {
      return { ...state, count: 0 };
    }
    default: {
      return state;
    }
  }
};
