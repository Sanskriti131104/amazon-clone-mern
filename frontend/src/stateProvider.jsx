import React, { createContext, useContext, useReducer } from 'react';

// Prepares the global data layer context
export const StateContext = createContext();

// Wraps our entire application and provides the global data layer vault
export const StateProvider = ({ reducer, initialState, children }) => (
  <StateContext.Provider value={useReducer(reducer, initialState)}>
    {children}
  </StateContext.Provider>
);

// Pulls information directly out of the global data layer vault
export const useStateValue = () => useContext(StateContext);