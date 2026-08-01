import React from 'react';

import './MainHeader.css';


//the data from the MainNavigation.jsx file is passed to MainHeader.jsx file using props. The MainHeader component will receive this data as props and will display it in the header.
// the props.children is the data between the opening and closing tags of the MainHeader component in the MainNavigation.jsx file. <mainHeader> ... </mainHeader> The data between the opening and closing tags of the MainHeader component in the MainNavigation.jsx file is passed to the MainHeader component as props.children.
//  It is the content that is passed to the MainHeader component from the MainNavigation.jsx file. The props.children will be displayed in the header of the application.
const MainHeader = props => {
    return <header className='main-header'> {props.children} </header>
}

export default MainHeader;