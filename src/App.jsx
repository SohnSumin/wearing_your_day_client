import "./App.css";
import { Routes, Route } from "react-router-dom";
import { useEffect, useReducer, useState, createContext } from "react";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import MyCloset from "./pages/MyCloset";
import MyInfo from "./pages/MyInfo";
import Editor from "./pages/Editor";

function reducer(state, action) {
  let nextState;
  switch (action.type) {
    case "INIT_USER":
      return Array.isArray(action.users) ? action.users : [];

    case "CREATE_USER": {
      nextState = [action.users, ...state];
      break;
    }

    case "UPDATE_USER": {
      nextState = state.map((item) =>
        String(item.id) === String(action.users.id) ? action.users : item
      );
      break;
    }
    case "DELETE": {
      nextState = state.filter((item) => String(item.id) !== String(action.id));
      break;
    }
    default:
      return state;
  }
  localStorage.setItem("users", JSON.stringify(nextState));
  return nextState;
}

export const StateContext = createContext();
export const DispatchContext = createContext();

function App() {
  const [users, dispatch] = useReducer(reducer, []);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const savedUsers = localStorage.getItem("users");
    if (savedUsers) {
      dispatch({ type: "INIT_USER", users: JSON.parse(savedUsers) });
    }

    const savedUser = localStorage.getItem("currentUser");
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
  }, []);
  const onCreateUser = (
    id,
    password,
    name,
    gender,
    birth,
    weight,
    height,
    style
  ) => {
    dispatch({
      type: "CREATE_USER",
      users: {
        id,
        password,
        name,
        gender,
        birth,
        weight,
        height,
        style,
        clothes: {},
      },
    });
  };

  const onClearCloset = () => {
    if (!currentUser) return;

    const updatedUser = {
      ...currentUser,
      clothes: {},
    };

    dispatch({
      type: "UPDATE_USER",
      users: updatedUser,
    });

    setCurrentUser(updatedUser);
    localStorage.setItem("currentUser", JSON.stringify(updatedUser));
  };

  console.log(users);

  return (
    <>
      <StateContext.Provider value={{ users, currentUser }}>
        <DispatchContext.Provider
          value={{ onCreateUser, setCurrentUser, onClearCloset, dispatch }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/mycloset" element={<MyCloset />} />
            <Route path="/myinfo" element={<MyInfo />} />
            <Route path="/editor" element={<Editor />} />
          </Routes>
        </DispatchContext.Provider>
      </StateContext.Provider>
    </>
  );
}

export default App;
