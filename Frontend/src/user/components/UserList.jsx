//NO DIFFERENCE IN V6 SIMILAR CODE

import React from 'react';

import Card from '../../shared/components/UIElements/Card';
import UserItem from './UserItem';
import './UserList.css' ; 

// This data comes from the backend to the frontend.
// It is first received in Users.jsx, then passed to UserList.jsx using props.
// From UserList.jsx, it is further passed to UserItem.jsx using props.
// Finally, the data is displayed in the frontend UI.

//FLOW:
// Users.jsx (Parent)
//         ↓ props
// UserList.jsx (Child)
//         ↓ props
// UserItem.jsx (Child)

const UserList = props => {
    if(props.items.length === 0){   //this is if no users are present
        // classnamr center is used to center the text in the middle of the page. It is defined in UserList.css file.
        // the card component is used to display the message in a card format. It is defined in Card.jsx file. It is a reusable component that can be used in different parts of the application.
        return (
            <div className="center"> 
            <Card> 
                <h2>No Users found.</h2>
            </Card>
            </div>
        )
    }

    return (
        <ul className='users-list'>
        {props.items.map(user => (
            <UserItem 
            key = {user.id}
            id = {user.id}
            image = {user.image} 
            name={user.name} 
            placeCount={user.places.length} 
            />
        ))}
        </ul>     //PASSING DATA TO UserItem.jsx, NAME, ID, PLACES,ETC
    )
};
// the data name,id,image,placeCount came from file Users.jsx and is passed to UserItem.jsx using props.
//  We know that props are being passed from Users.jsx to UserList.jsx because in Users.jsx we are using the UserList component and passing the USERS data as props to it. 
// From UserList.jsx, it is further passed to UserItem.jsx using props. We know that props are being passed from UserList.jsx to UserItem.jsx because in UserList.jsx 
// we are using the UserItem component and passing the user data as props to it. 
// Finally, the data is displayed in the frontend UI. We know that the data is being displayed in the frontend UI because in UserItem.jsx we are using the props to display the user data in the UI.


export default UserList;