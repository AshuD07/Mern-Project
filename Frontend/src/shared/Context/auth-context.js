// context is a way to share data between components without having to pass props down manually at every level. 
// It allows you to create a global state that can be accessed by any component in the component tree.
//  In this case, we are creating an auth context that will hold the authentication state of the user and provide functions to login and logout.

import { createContext } from "react";

export const AuthContext =createContext({
    isLoggedIn: false, 
    userId: null,
    token: null,
    login: () => {}, 
    logout: () => {}   
    // this means that we are creating a context with a default value of an object with isLoggedIn set to false and login and logout functions that do nothing. 
    // This is just a placeholder for the actual values that will be provided by the AuthContextProvider component.
    });