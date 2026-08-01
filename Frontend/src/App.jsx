import React, { useState , useCallback } from 'react'
import { BrowserRouter as Router, Route, Redirect, Switch } from 'react-router-dom'
import Users from './user/pages/Users'
import NewPlaces from './places/pages/NewPlaces'
import UserPlaces from './places/pages/UserPlaces'
import MainNavigation from './shared/components/Navigation/MainNavigation'
import UpdatePlace from './places/pages/UpdatePlace'
import Auth from './user/pages/Auth'
import {AuthContext} from './shared/Context/auth-context'


const App = () => {
//FROM 46: if 'exact is applied then the path will be rendered only when the path is exactly the same as the one specified in the route. 
//FROM 46: For example, if you have a route with path="/" and 'exact' is not applied, it will match all URLs that start with "/",
//FROM 46: Using Redirect make sure that when the user visits the root URL ("/"), they are automatically redirected to the "/" page. This is a common practice to provide a default landing page for your application.
//FROM 46: Switch component is used to group multiple Route components and ensures that only the first matching route is rendered. 
//FROM 46: if switch would've not been used then even you typed localhost:5162/places/new it would redirect to "/".

//MAIN WASUSED TO WRAP THE SWITCH COMPONENT BECAUSE WE WANT TO DISPLAY THE MAIN NAVIGATION IN ALL THE PAGES OF THE APPLICATION.
// The main adds some space to the header using the main.css 
//FROM 46: MAIN NAVIGATION TAG WAS INTRODUCED

// FROM 52: path="/:userId/places" this is used to make the route dynamic so that we can access the userId in the UserPlaces component using useParams hook.

// authcontext.provider is wrapped around the router so that we can access the authcontext in all the components of the application.
// speaking in context of output it is used to provide the authentication state and functions to the entire application. It allows components to access the authentication state (isLoggedIn) and functions (login, logout) without having to pass them down through props. 

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userId, setUserId] = useState(false);

  const login = useCallback((uid) => {
    setIsLoggedIn(true);
    setUserId(uid);
  }, []);

  const logout = useCallback(() => {
    setIsLoggedIn(false);
    setUserId(null);
  }, []);

  let routes;

  if(isLoggedIn) {
    routes = 
      <Switch>
      <Route path="/" exact>
           <Users/>
        </Route>

        <Route path="/:userId/places" exact>
          <UserPlaces/>
        </Route>

         <Route path="/places/new" exact>
           <NewPlaces/>
        </Route>

        <Route path="/places/:placeId">
            <UpdatePlace />
        </Route>

        <Redirect to="/" />
    ;
      </Switch>
  } else {
    routes = (
      <Switch>
      <Route path="/" exact>
           <Users/>
      </Route>

      <Route path="/:userId/places" exact>
          <UserPlaces/>
      </Route>

      <Route path="/">
            <Auth/>
        </Route>

      <Redirect to="/auth" />
      </Switch>
    ) ;

  }

  return (
    <AuthContext.Provider value={{isLoggedIn: isLoggedIn, userId: userId, login: login, logout: logout }}>

    <Router>

      <MainNavigation/> 
      <main>
      <Switch>
        {routes}
      </Switch>
      </main>
    </Router>

    </AuthContext.Provider>  // this wrapping helps to hide myplaces, newplaces and updateplaces from the user when he is not logged in. (because we are using the isloggedin state in those components to check if the user is logged in or not) 
    
  )
}


export default App
