
import React, {useContext} from 'react'
import { NavLink } from 'react-router-dom/cjs/react-router-dom.min';
import './NaviLinks.css'
import { AuthContext } from '../../Context/auth-context';  //this is imported to show the links based on the authentication state of the user. If the user is logged in then it will show the links otherwise it will not show the links.


const NavLinks = () => {
    // exact is used to make sure that the active class is only applied to the exact path and not to any other path that starts with the same path.
    //  For example, if we have a route with path="/" and we don't use exact, then the active class will be applied to all routes that start with "/". 
    // But if we use exact, then the active class will only be applied to the route with path="/". 
    // This is important because we want to highlight the active link in the navigation bar and we don't want to highlight all links that start with the same path.
    // in short exact with help of css will highlight the active link in the navigation bar and it will not highlight all links that start with the same path.

    const auth = useContext(AuthContext);  //this is used to get the authentication state of the user. If the user is logged in then it will return true otherwise it will return false.

  return <ul className='nav-links'>
          <li>
        <NavLink to="/" exact>All Users</NavLink>
       </li>
    
    {auth.isLoggedIn && (
       <li>
        <NavLink to={`/${auth.userId}/places`}>My Places</NavLink>
       </li>
    )}

    {auth.isLoggedIn && (
       <li>
        <NavLink to="/places/new">Add Places</NavLink>
       </li>
    )}

    {!auth.isLoggedIn && (
       <li>
        <NavLink to="/auth">Authenticate</NavLink>
       </li>
    )}

    {auth.isLoggedIn && ( 
       <li>
       <button onClick={auth.logout}> LOGOUT </button>
       </li>
    )}

     </ul>
    
  
}
// fFROM 47: For now only two links are working because we have only defined two routes in App.jsx file.
//  The other two links will not work because we have not defined the routes for them in App.jsx file.
// the /places/new is works because in App.jsx we have defined a route with path="/places/new" 
// and we have used the Switch component to group all the routes together.

export default NavLinks