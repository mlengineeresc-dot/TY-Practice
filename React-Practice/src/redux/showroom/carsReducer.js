const initialvalue = {
  maruti: 10,
  jeep: 6,
  skoda: 4,
};

export const carsReducer = (state = initialvalue, action) => {
  switch (action.type) {
    case "maruti": {
      if (state.maruti >= action.count)
        
        return { ...state, maruti: state.maruti - action.count };
      else {
        state;
      }
    }
    case "jeep": {
      if (state.jeep >= action.count)
        return { ...state, jeep: state.jeep - action.count };
      else {
        state;
      }
    }
    case "skoda": {
      if (state.skoda >= action.count)
        return { ...state, skoda: state.skoda - action.count };
      else {
        state;
      }
    }
    default: {
      return state;
    }
  }
};
