import React, { createContext, useEffect, useReducer } from "react";
import { loadState, saveState } from "../../config/storage";

export const AppContextWrapper = createContext();

const initialValue = loadState("users") || {
  userList: [],
  editUser: null,
};

const appReducer = (state, action) => {
  switch (action.type) {
    case "CREATE_USER":
      return { ...state, userList: [...state.userList, action.value] };
    case "DELETE_USER":
      return {
        ...state,
        userList: state.userList.filter((item) => item.id !== action.id),
      };
    case "UPDATE_USER":
      return { ...state, editUser: action.value };
    case "EDIT_USER":
      return {
        ...state,
        userList: state.userList.map((item) =>
          item.id === action.value.id ? action.value : item
        ),
        editUser: null,
      };
    default:
      return state;
  }
};

export const AppContext = ({ children }) => {
  const [data, dispatch] = useReducer(appReducer, initialValue);

  useEffect(() => {
    saveState("users", data);
  }, [data]);
  return (
    <AppContextWrapper.Provider value={{ data, dispatch }}>
      {children}
    </AppContextWrapper.Provider>
  );
};
