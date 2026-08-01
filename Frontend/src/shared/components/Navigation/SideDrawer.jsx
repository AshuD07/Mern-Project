// this is for mobile devices, when the screen size is small, the side drawer will be displayed. It is a component that is used to display the navigation links in a drawer format. It is defined in SideDrawer.jsx file. It is a reusable component that can be used in different parts of the application.

import React from 'react';
import ReactDOM from 'react-dom';

import './SideDrawer.css';
import { CSSTransition } from 'react-transition-group'  //this component is wrapped around <aside> </aside>

const SideDrawer = props => {
  const content = ( <CSSTransition in={props.show} timeout={200} classNames="slide-in-left" mountOnEnter unmountOnExit>
                      <aside className='side-drawer'> {props.children} </aside>
                   </CSSTransition>
  );
  return ReactDOM.createPortal(content, document.getElementById('drawer-hook'));
}

export default SideDrawer

// from 49: ReactDOM.createPortal is used to render the content of the side drawer in a different part of the DOM tree.
//  It is used to render the side drawer in a different part of the DOM tree because we want to display the side drawer on top of the main content and 
// we don't want to affect the layout of the main content. The side drawer will be rendered in the div with id "drawer-hook" that is defined in index.html file.
//  This is done to avoid any CSS issues that may arise when we try to render the side drawer inside the main content.