import React, { useState } from 'react';
import {Link} from 'react-router-dom'

import MainHeader from './MainHeader';
import './MainNavigation.css'

import NavLinks from './NavLinks';
import SideDrawer from './SideDrawer';

import Backdrop from '../UIElements/Backdrop';


//GO TO APP.JSX AND IMPORT THIS FILE THERE TO ADD HEADER COMPONENT


//this data will be used by MainHeader component to display the navigation links in the header. 
// It is defined in MainNavigation.jsx file. It is a reusable component that can be used in different parts of the application. 
// The MainHeader component will receive this data as props and will display it in the header. 


// FROM 48: react.fragment is used to wrap the side drawer and the main header components because we can only return one component from a component.
// so to return both the side drawer and the main header components, we need to wrap them in a react fragment.
// in short we weren't able to use sidedrawer.jsx and mainheader.jsx at a time it would give syntax error hence react.fragment was introduced

const MainNavigation = () => {
// the three span tags are used to create the menu button in the header.  The menu button is styled using CSS in MainNavigation.css file. The menu button is displayed only in mobile devices using CSS media queries. The media queries are defined in MainNavigation.css file.

// how the sidebar works know more using chatgpt
// useState stores whether the SideDrawer should be open or closed.
// drawerIsOpen is initially false, so the SideDrawer is not rendered.
// The expression:
// drawerIsOpen && <SideDrawer />
// means:
// "Render SideDrawer only if drawerIsOpen is true."
// When setDrawerIsOpen(true) runs, React re-renders the component
// and the SideDrawer appears.
// When setDrawerIsOpen(false) runs, React removes the SideDrawer
// from the DOM, making it disappear.

const [drawerIsOpen, setDrawerIsOpen] = useState(false);
// if drawerIsOpen is true then sideDrawer will be rendered otherwise not 

const OpenDrawer = () => {
    console.log('Button clicked, opening drawer');
    setDrawerIsOpen(true);
};

const CloseDrawer = () => {
    console.log('Closing drawer');
    setDrawerIsOpen(false);   // to make this work a new component is created backdrop.jsx and .css so whenever you
                           // click on the background side of drawer the drawer gets closed.
}

    return (
<React.Fragment>
{drawerIsOpen && <Backdrop onClick={CloseDrawer} /> }

    
        <SideDrawer show={drawerIsOpen}>
            <nav className='main-navigation__drawer-nav'>
                <NavLinks />
            </nav>
        </SideDrawer> 
        
        <MainHeader> 
        <button className="main-navigation__menu-btn" onClick={OpenDrawer}>
        <span> </span>
        <span> </span>
        <span> </span>
        </button>

        <h1 className='main-navigation__title'>
            <Link to="/"> Your Places </Link>
        </h1>
        <nav className='main-navigation__header-nav'>
           <NavLinks />
        </nav>
        </MainHeader>
</React.Fragment>
    );
};

// the classname "main-Navigation__menu-btn" is used to style the menu button in the header. It is defined in MainNavigation.css file. It is used to display the menu button in the header and to style it. The menu button is used to toggle the side drawer in mobile devices.
// the classname "main-navigation__title" is used to style the title of the header. It is defined in MainNavigation.css file. It is used to display the title of the header and to style it. The title is used to display the name of the application in the header.
// the classname "main-navigation__header-nav" is used to style the navigation links in the header. It is defined in MainNavigation.css file. It is used to display the navigation links in the header and to style them. The navigation links are used to navigate to different pages of the application.


// what the main-navigation_header-nav class does is when the screen size is small, it hides the navigation links in the header and displays the menu button.
//  When the menu button is clicked, it toggles the side drawer that contains the navigation links. This is done using CSS media queries. 
// The media queries are defined in MainNavigation.css file.
export default MainNavigation;


//    this code is used to conditionally render the side drawer. It means that the side drawer will only be rendered if the drawerIsOpen state is true. When the menu button is clicked,
//                          it sets the drawerIsOpen state to true, which causes the side drawer to be rendered.
//                           When the backdrop is clicked, it sets the drawerIsOpen state to false, which causes the side drawer to be removed from the DOM. This is a common pattern in React for conditionally rendering components based on state.
//  {drawerIsOpen && (  
//         <SideDrawer>
//             <nav className='main-navigation__drawer-nav'>
//                 <NavLinks />
//             </nav>
//         </SideDrawer> 
//         )}